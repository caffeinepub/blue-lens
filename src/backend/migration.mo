import Nat "mo:core/Nat";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

module {
  type LatLong = {
    lat : Float;
    long : Float;
  };

  type Region = {
    id : Nat;
    name : Text;
    coordinates : LatLong;
    population : Nat;
  };

  type WaterQualityScore = {
    regionId : Nat;
    score : Int;
    lastMeasured : Time.Time;
  };

  type ViolationType = {
    #BoilWaterNotice;
    #EColiContamination;
    #LeadContamination;
  };

  type Violation = {
    id : Nat;
    regionId : Nat;
    vtype : ViolationType;
    status : { #Active; #PendingInvestigation; #Resolved };
    reported : Time.Time;
    resolved : ?Time.Time;
  };

  type OldActor = {
    regions : Map.Map<Nat, Region>;
    waterQualityScores : Map.Map<Nat, WaterQualityScore>;
    violations : Map.Map<Nat, Violation>;
  };

  type Actor = {
    regions : Map.Map<Nat, Region>;
    waterQualityScores : Map.Map<Nat, WaterQualityScore>;
    violations : Map.Map<Nat, Violation>;
  };

  public func run(old : OldActor) : Actor {
    let regions = Map.fromIter<Nat, Region>([
      (1, {
        id = 1;
        name = "Central City";
        coordinates = { lat = 40.7128; long = -74.0060 };
        population = 1000000;
      }),
      (2, {
        id = 2;
        name = "Lakeview";
        coordinates = { lat = 41.8781; long = -87.6298 };
        population = 500000;
      }),
      (3, {
        id = 3;
        name = "Riverbend";
        coordinates = { lat = 34.0522; long = -118.2437 };
        population = 750000;
      }),
      (4, {
        id = 4;
        name = "Highland Park";
        coordinates = { lat = 39.7392; long = -104.9903 };
        population = 250000;
      }),
    ].values());

    let waterQualityScores = Map.fromIter<Nat, WaterQualityScore>([
      (1, {
        regionId = 1;
        score = 85;
        lastMeasured = Time.now() - 86400_000_000_000;
      }),
      (2, {
        regionId = 2;
        score = 78;
        lastMeasured = Time.now() - 43200_000_000_000;
      }),
      (3, {
        regionId = 3;
        score = 92;
        lastMeasured = Time.now() - 21600_000_000_000;
      }),
      (4, {
        regionId = 4;
        score = 88;
        lastMeasured = Time.now() - 10800_000_000_000;
      }),
    ].values());

    let violations = Map.fromIter<Nat, Violation>([
      (1, {
        id = 1;
        regionId = 1;
        vtype = #BoilWaterNotice;
        status = #Active;
        reported = Time.now() - 604800_000_000_000;
        resolved = null;
      }),
      (2, {
        id = 2;
        regionId = 2;
        vtype = #EColiContamination;
        status = #PendingInvestigation;
        reported = Time.now() - 259200_000_000_000;
        resolved = null;
      }),
      (3, {
        id = 3;
        regionId = 3;
        vtype = #LeadContamination;
        status = #Resolved;
        reported = Time.now() - 172800_000_000_000;
        resolved = ?(Time.now() - 86400_000_000_000);
      }),
      (4, {
        id = 4;
        regionId = 4;
        vtype = #BoilWaterNotice;
        status = #Active;
        reported = Time.now() - 43200_000_000_000;
        resolved = null;
      }),
      (5, {
        id = 5;
        regionId = 1;
        vtype = #EColiContamination;
        status = #PendingInvestigation;
        reported = Time.now() - 21600_000_000_000;
        resolved = null;
      }),
      (6, {
        id = 6;
        regionId = 2;
        vtype = #LeadContamination;
        status = #Active;
        reported = Time.now() - 10800_000_000_000;
        resolved = null;
      }),
    ].values());

    {
      regions;
      waterQualityScores;
      violations;
    };
  };
};
