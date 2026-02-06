import Text "mo:core/Text";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Migration "migration";

(with migration = Migration.run)
actor {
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
    score : Int; // 0-100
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

  module Region {
    public func compare(a : Region, b : Region) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let regions = Map.empty<Nat, Region>();
  let waterQualityScores = Map.empty<Nat, WaterQualityScore>();
  let violations = Map.empty<Nat, Violation>();

  public shared ({ caller }) func addRegion(id : Nat, name : Text, lat : Float, long : Float, population : Nat) : async () {
    if (regions.containsKey(id)) { Runtime.trap("Region already exists") };
    let region : Region = {
      id;
      name;
      coordinates = { lat; long };
      population;
    };
    regions.add(id, region);
  };

  public shared ({ caller }) func addWaterQualityScore(regionId : Nat, score : Int, lastMeasured : Time.Time) : async () {
    if (score < 0 or score > 100) { Runtime.trap("Score must be between 0-100") };
    if (not regions.containsKey(regionId)) { Runtime.trap("Region does not exist") };
    let wqs : WaterQualityScore = {
      regionId;
      score;
      lastMeasured;
    };
    waterQualityScores.add(regionId, wqs);
  };

  public query ({ caller }) func getRegions() : async [Region] {
    regions.values().toArray().sort();
  };

  public query ({ caller }) func getWaterQualityScores() : async [WaterQualityScore] {
    waterQualityScores.values().toArray();
  };

  func getViolationsByStatusHelper(status : { #Active; #PendingInvestigation; #Resolved }) : [Violation] {
    violations.values().toArray().filter(
      func(v) { v.status == status }
    );
  };

  public query ({ caller }) func getActiveViolations() : async [Violation] {
    getViolationsByStatusHelper(#Active);
  };

  public query ({ caller }) func getPendingInvestigations() : async [Violation] {
    getViolationsByStatusHelper(#PendingInvestigation);
  };

  public query ({ caller }) func getResolvedViolations() : async [Violation] {
    getViolationsByStatusHelper(#Resolved);
  };

  public shared ({ caller }) func addViolation(
    id : Nat,
    regionId : Nat,
    vtype : ViolationType,
    status : { #Active; #PendingInvestigation; #Resolved },
  ) : async () {
    if (violations.containsKey(id)) { Runtime.trap("Violation already exists") };
    let violation : Violation = {
      id;
      regionId;
      vtype;
      status;
      reported = Time.now();
      resolved = null;
    };
    violations.add(id, violation);
  };
};
