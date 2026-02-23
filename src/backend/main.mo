import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Text "mo:core/Text";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
  };

  module ContactSubmission {
    public func compare(by1 : ContactSubmission, by2 : ContactSubmission) : Order.Order {
      Text.compare(by1.name, by2.name);
    };
  };

  let contactSubmissions = Map.empty<Text, ContactSubmission>();

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async Text {
    let submission : ContactSubmission = {
      name;
      email;
      message;
    };

    if (contactSubmissions.containsKey(email)) {
      Runtime.trap("A submission with this email already exists.");
    };

    contactSubmissions.add(email, submission);
    "Thank you for contacting us, " # name # "! Your message has been received.";
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort();
  };
};
