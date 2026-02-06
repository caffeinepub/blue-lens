import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Region {
    id: bigint;
    name: string;
    population: bigint;
    coordinates: LatLong;
}
export interface LatLong {
    lat: number;
    long: number;
}
export type Time = bigint;
export interface WaterQualityScore {
    lastMeasured: Time;
    score: bigint;
    regionId: bigint;
}
export interface Violation {
    id: bigint;
    status: Variant_Active_PendingInvestigation_Resolved;
    resolved?: Time;
    vtype: ViolationType;
    regionId: bigint;
    reported: Time;
}
export enum Variant_Active_PendingInvestigation_Resolved {
    Active = "Active",
    PendingInvestigation = "PendingInvestigation",
    Resolved = "Resolved"
}
export enum ViolationType {
    EColiContamination = "EColiContamination",
    LeadContamination = "LeadContamination",
    BoilWaterNotice = "BoilWaterNotice"
}
export interface backendInterface {
    addRegion(id: bigint, name: string, lat: number, long: number, population: bigint): Promise<void>;
    addViolation(id: bigint, regionId: bigint, vtype: ViolationType, status: Variant_Active_PendingInvestigation_Resolved): Promise<void>;
    addWaterQualityScore(regionId: bigint, score: bigint, lastMeasured: Time): Promise<void>;
    getActiveViolations(): Promise<Array<Violation>>;
    getPendingInvestigations(): Promise<Array<Violation>>;
    getRegions(): Promise<Array<Region>>;
    getResolvedViolations(): Promise<Array<Violation>>;
    getWaterQualityScores(): Promise<Array<WaterQualityScore>>;
}
