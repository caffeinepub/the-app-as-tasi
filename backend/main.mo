import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Nat "mo:core/Nat";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Random "mo:core/Random";
import Runtime "mo:core/Runtime";

actor {
  include MixinStorage();

  type User = {
    name : Text;
    email : Text;
    bookedServices : [Text];
  };

  type Service = {
    id : Text;
    name : Text;
    location : Text;
  };

  type OTPRecord = {
    email : Text;
    otp : Text;
  };

  let users = Map.empty<Text, User>();
  let services = Map.empty<Text, Service>();
  let otpRecords = Map.empty<Text, OTPRecord>();

  let predefinedServices = [
    { id = "service1"; name = "Plumbing"; location = "Downtown" },
    { id = "service2"; name = "Electrician"; location = "Uptown" },
    { id = "service3"; name = "Cleaning"; location = "Midtown" },
  ];

  for (service in predefinedServices.values()) {
    services.add(service.id, service);
  };

  func generateOTP() : async Text {
    let randomGenerator = Random.crypto();
    let randomNumber = await* randomGenerator.natRange(0, 900_000);
    let otpNumber = 100_000 + randomNumber;
    otpNumber.toText();
  };

  public shared ({ caller }) func registerUser(name : Text, email : Text) : async Text {
    if (users.containsKey(email)) {
      Runtime.trap("Email already registered");
    };

    let newUser : User = {
      name;
      email;
      bookedServices = [];
    };

    users.add(email, newUser);
    "User registered successfully";
  };

  public query ({ caller }) func getServices() : async [Service] {
    services.values().toArray();
  };

  public shared ({ caller }) func bookService(email : Text, serviceId : Text) : async Text {
    switch (users.get(email)) {
      case (null) { Runtime.trap("User not found") };
      case (?user) {
        switch (services.get(serviceId)) {
          case (null) { Runtime.trap("Service not found") };
          case (?_service) {
            let otp = await generateOTP();
            let otpRecord = { email; otp };
            otpRecords.add(email, otpRecord);

            let updatedUser = {
              user with bookedServices = user.bookedServices.concat([serviceId]);
            };
            users.add(email, updatedUser);

            otp;
          };
        };
      };
    };
  };

  public shared ({ caller }) func verifyOTP(email : Text, providedOTP : Text) : async Text {
    switch (otpRecords.get(email)) {
      case (null) { Runtime.trap("No OTP record found for this email") };
      case (?otpRecord) {
        if (otpRecord.otp == providedOTP) {
          otpRecords.remove(email);
          "OTP verified successfully";
        } else {
          Runtime.trap("Invalid OTP. Please try again.");
        };
      };
    };
  };

  public shared ({ caller }) func uploadDocument(documentRef : Storage.ExternalBlob, userEmail : Text, name : Text) : async () {
    switch (users.get(userEmail)) {
      case (?_user) {
        users.add(userEmail, _user);
      };
      case (null) {
        Runtime.trap("User not found.");
      };
    };
  };
};
