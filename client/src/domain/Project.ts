import {Instrument} from "./Instrument.ts";
import {ExportContext} from './ExportContext.ts';
import {StaffSystem} from './StaffSystem.ts';
import type {ProjectScoreDetails} from './ProjectScoreDetails.ts';

export class Project implements ProjectScoreDetails {
    id: string;

    projectName: string;

    title: string;

    subtitle: string;

    author: string;

    authorDate: string;

    genre: string;

    allowLayoutModelTraining: boolean = false;

    private readonly _instruments: Instrument[];

    exports: ExportContext[] = [];

    systems: StaffSystem[] = [];

    constructor(projectId: string = "", projectName: string = "", instruments: Instrument[] = [],
                score?: ProjectScoreDetails) {
        this.id = projectId;
        this.projectName = projectName;
        this._instruments = instruments;
        this.title = score?.title ?? '';
        this.subtitle = score?.subtitle ?? '';
        this.author = score?.author ?? '';
        this.authorDate = score?.authorDate ?? '';
        this.genre = score?.genre ?? '';
    }

    get exportTitle(): string {
        return this.title?.trim() || this.projectName;
    }

    public addInstrument(instrument: Instrument) {
        if (!this._instruments.find(existing => existing.id === instrument.id)) {
            this._instruments.push(instrument);
        }
    }

    public deleteInstrument(instrumentId: string): boolean {
        const index = this._instruments.findIndex(instrument => instrument.id === instrumentId);
        if (index < 0) return false;
        this._instruments.splice(index, 1);
        for (const context of [...this.exports]) {
            if (context.instrumentIds.includes(instrumentId)) this.deleteExportContext(context.id);
        }
        return true;
    }

    public getInstrument(instrumentTitle: string): Instrument | undefined {
        const id = Instrument.createId(instrumentTitle);
        return this._instruments.find(instrument => instrument.id === id);
    }

    public getOrCreateInstrument(instrumentTitle: string, shortcut: string): Instrument {
        const existing = this.getInstrument(instrumentTitle);
        if (existing) return existing;
        return this.createInstrument(instrumentTitle, shortcut);
    }

    public createInstrument(instrumentTitle: string, shortcut: string): Instrument {
        const instrument = new Instrument(instrumentTitle, shortcut);
        const baseId = instrument.id;
        for (let suffix = 2; this._instruments.some(existing => existing.id === instrument.id); suffix++) {
            instrument.id = `${baseId}-${suffix}`;
        }
        this.addInstrument(instrument);
        return instrument;
    }

    public get instruments(): Instrument[] {
        return this._instruments;
    }

    public getOrCreateExportContext(instruments: readonly Instrument[]): ExportContext {
        const context = new ExportContext(instruments.map(instrument => instrument.id));
        const existing = this.exports.find(existing => existing.id === context.id);
        if (existing) return existing;
        this.exports.push(context);
        return context;
    }

    public deleteExportContext(exportId: string): boolean {
        if (!this.exports.some(context => context.id === exportId)) return false;
        this.exports = this.exports.filter(context => context.id !== exportId);
        return true;
    }

    public resolveInstruments(context: ExportContext): Instrument[] {
        const instrumentIds = new Set(context.instrumentIds);
        return this._instruments.filter(instrument => instrumentIds.has(instrument.id));
    }

}
