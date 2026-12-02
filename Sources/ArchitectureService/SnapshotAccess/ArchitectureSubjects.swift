import ArchitectureCore
import ArchitectureIR

/// The original DSL projection, independent of the subset currently visible in a Map viewport.
enum ArchitectureSubjects {
  static func records(_ snapshot: Snapshot) -> [JSONValue] {
    var rows: [JSONValue] = []
    for node in snapshot.entities where node.attributes["context.ref"] != nil {
      let attrs = node.attributes
      guard let detail = attrs["context.structure"] else { continue }
      let kinds = ["softwareSystem": "system", "person": "person", "application": "runtime", "dataStore": "resource"]
      guard let kind = kinds[node.kind] else { continue }
      var row: [String: JSONValue] = ["id": .string(node.id), "name": .string(node.name), "kind": .string(detail["external"].bool == true ? "external" : kind),
        "owned": .array(detail["owned"].array.map { $0["id"] }),
        "dependencies": .array(detail["dependencies"].array.map { $0["id"] }),
        "citations": attrs["context.citedSources"] ?? .array([])]
      if let entry = detail.object["entry"] {
        row["entry"] = entry
        row["entryID"] = entry["id"]
      }
      rows.append(.object(row))
    }
    var seen = Set<String>()
    for fact in snapshot.facts where fact.producer == "c4.structurizr" {
      for declaration in fact.attributes["context.declarations"]?.array ?? [] {
        guard let id = declaration["id"].string, seen.insert(id).inserted else { continue }
        rows.append(.object(["id": .string(id), "name": fact.attributes["context.operation"] ?? .string(fact.kind),
          "kind": .string("relationship"), "source": declaration["source"], "target": declaration["target"],
          "owned": .array([]), "dependencies": .array([]), "citations": declaration["citations"]]))
      }
    }
    return rows.sorted { ($0["id"].string ?? "") < ($1["id"].string ?? "") }
  }
}
