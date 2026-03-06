import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  // Types
  type MenuItem = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat; // price in rupees
    category : Text;
  };

  type ShopInfo = {
    name : Text;
    address : Text;
  };

  // State
  let menuItems = Map.empty<Nat, MenuItem>();
  var nextMenuItemId = 1;

  // Helper Functions
  func addMenuItemInternal(name : Text, description : Text, price : Nat, category : Text, incrementId : Bool) : Nat {
    let id = nextMenuItemId;
    let menuItem : MenuItem = {
      id;
      name;
      description;
      price;
      category;
    };
    menuItems.add(id, menuItem);
    if (incrementId) { nextMenuItemId += 1 };
    id;
  };

  // Public Queries
  public query ({ caller }) func getAllMenuItems() : async [MenuItem] {
    menuItems.values().toArray();
  };

  public query ({ caller }) func getItemsByCategory(category : Text) : async [MenuItem] {
    menuItems.values().toArray().filter(func(item) { Text.equal(item.category, category) });
  };

  public query ({ caller }) func getShopInfo() : async ShopInfo {
    {
      name = "Lucky Chicken Dhaba";
      address = "Front of Fork and Spoon, Italva Road, Navsari";
    };
  };

  // Admin Functions
  public shared ({ caller }) func addMenuItem(name : Text, description : Text, price : Nat, category : Text) : async Nat {
    addMenuItemInternal(name, description, price, category, true);
  };

  public shared ({ caller }) func updateMenuItem(id : Nat, name : Text, description : Text, price : Nat, category : Text) : async () {
    switch (menuItems.get(id)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (?_existing) {
        let updatedItem : MenuItem = {
          id;
          name;
          description;
          price;
          category;
        };
        menuItems.add(id, updatedItem);
      };
    };
  };

  public shared ({ caller }) func removeMenuItem(id : Nat) : async () {
    switch (menuItems.get(id)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (?_item) {
        menuItems.remove(id);
      };
    };
  };
};
