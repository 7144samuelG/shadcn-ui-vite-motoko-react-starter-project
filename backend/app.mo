import OrderedMap "mo:base/OrderedMap";

import Time "mo:base/Time";
import Iter "mo:base/Iter";
import Text "mo:base/Text";
persistent actor TodoApp {
  transient let natMap = OrderedMap.Make<Text>(Text.compare);
  type Todo = {
    id : Text;
    title : Text;
    description : Text;
    completed : Bool;
    createdAt : Int;
  };

  var todos = natMap.empty<Todo>();
  var nextId = 0;
  public func addTodo(id:Text,title : Text, description : Text) : async Text {
    
    let todo : Todo = {
      id=id;
      title;
      description;
      completed = false;
      createdAt = Time.now();
    };
    todos := natMap.put(todos, id, todo);
    nextId += 1;
    id;
  };
  public func updateTodo(id : Text) : async Bool {
    switch (natMap.get(todos, id)) {
      case (null) { false };
      case (?existing) {
        let updated : Todo = {
          id;
          title=existing.title;
          description=existing.description;
          completed=true;
          createdAt = existing.createdAt;
        };
        todos := natMap.put(todos, id, updated);
        true;
      };
    };
    
  };
   public func deleteTodo(id : Text) : async Bool {
    
      switch (natMap.get(todos, id)) {
        case null { false };
        case (?_) {
          todos := natMap.delete(todos, id);
          true;
        };
      }
    
  };

public query func getTodo(id : Text) : async ?Todo {
    natMap.get(todos, id);
  };

  public query func listTodos() : async [Todo] {
    Iter.toArray(natMap.vals(todos));
  };
  /// Delete all todo items
  public func clearAllTodos() : async () {
    todos := natMap.empty();
  };


}