// eicrecon-resolutions.data.mts: reads eicrecon-resolutions.yaml at build time for the page
// eicrecon-resolutions.md. The YAML is the hand-edited source (also meant to be read by scripts and AI agents);
// this loader only formats the quantities for display and stops the build on a malformed entry.
import fs from "node:fs";
import { parse } from "yaml";

export interface Quantity {
    text: string;      // "2000 ns", "5.8 µm", "" when the field is absent
    note: string;
}

export interface DetectorRow {
    name: string;
    csv: string;           // CSV names (trk_hit_system_name or cal_hit_collection), comma-joined
    algorithm: string;
    time: Quantity;
    position: Quantity;
    energy: Quantity;
    threshold: Quantity;
    other: string[];
    stored: string;
    changed: string;
    source: string;        // full GitHub URL
    sourceLabel: string;   // path:line
}

export interface Group {
    id: string;
    title: string;
    text: string;
    detectors: DetectorRow[];
}

export interface Resolutions {
    eicrecon: string;
    image: string;
    checked: string;
    about: string;
    groups: Group[];
    algorithms: { name: string; text: string; source: string; sourceLabel: string }[];
}

export declare const data: Resolutions;

function quantity(value: any, where: string, problems: string[]): Quantity {
    if (value === undefined || value === null) return { text: "", note: "" };
    if (typeof value === "string") return { text: value, note: "" };
    const note = String(value.note ?? "");
    if (value.text !== undefined) return { text: String(value.text), note };
    if (value.sigma === undefined && value.value === undefined) {
        problems.push(`${where}: needs sigma, value or text`);
        return { text: "?", note };
    }
    const number = value.sigma ?? value.value;
    return { text: `${number} ${value.unit ?? ""}`.trim(), note };
}

export default {
    watch: ["./eicrecon-resolutions.yaml"],
    load([path]: string[]): Resolutions {
        const source = parse(fs.readFileSync(path, "utf-8"));
        const base: string = source.source_base;
        const problems: string[] = [];
        const link = (ref: string) => {
            const [file, line] = String(ref ?? "").split(":");
            return { url: file ? `${base}${file}${line ? `#L${line}` : ""}` : "", label: String(ref ?? "") };
        };
        const groups: Group[] = (source.groups ?? []).map((group: any) => ({
            id: group.id,
            title: group.title,
            text: group.text ?? "",
            detectors: (group.detectors ?? []).map((entry: any) => {
                const where = `${group.id}/${entry.name}`;
                if (!entry.name || !entry.source) problems.push(`${where}: name and source are required`);
                const ref = link(entry.source);
                return {
                    name: entry.name,
                    csv: (entry.csv ?? []).join(", "),
                    algorithm: entry.algorithm ?? "",
                    time: quantity(entry.time, `${where}.time`, problems),
                    position: quantity(entry.position, `${where}.position`, problems),
                    energy: quantity(entry.energy, `${where}.energy`, problems),
                    threshold: quantity(entry.threshold, `${where}.threshold`, problems),
                    other: entry.other ?? [],
                    stored: entry.stored ?? "",
                    changed: entry.changed ?? "",
                    source: ref.url,
                    sourceLabel: ref.label,
                };
            }),
        }));
        const algorithms = Object.entries<any>(source.algorithms ?? {}).map(([name, entry]) => {
            const ref = link(entry.source);
            return { name, text: String(entry.applies ?? ""), source: ref.url, sourceLabel: ref.label };
        });
        if (problems.length) throw new Error(`eicrecon-resolutions.yaml:\n  ${problems.join("\n  ")}`);
        return {
            eicrecon: source.eicrecon, image: source.image, checked: source.checked, about: source.about ?? "",
            groups, algorithms,
        };
    },
};
