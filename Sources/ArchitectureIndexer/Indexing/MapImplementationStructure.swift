import ArchitectureCore
import ArchitectureIR

/// Projects only direct source-backed relations for the resolved Map entries.
struct MapImplementationStructure {
  private let nodes: [String: Entity]
  private var owned: [String: Set<String>] = [:]
  private var dependencies: [String: Set<String>] = [:]

  init(indexed: [String: Entity], facts: Dictionary<String, Fact>.Values, entries: Set<String>) {
    nodes = indexed
    for fact in facts where entries.contains(fact.source) && indexed[fact.target]?.anchor != nil {
      if fact.kind == "contains" {
        if let kind = indexed[fact.target]?.kind,
           ["type", "interface", "actor", "function", "method", "variable", "field", "extension"].contains(kind) {
          owned[fact.source, default: []].insert(fact.target)
        }
      } else if ["candidateLocalImport", "dependsOn", "imports", "calls"].contains(fact.kind) {
        dependencies[fact.source, default: []].insert(fact.target)
      }
    }
  }

  func detail(entryID: String?) -> [String: JSONValue] {
    func reference(_ entity: Entity) -> JSONValue {
      .object(["id": .string(entity.id), "name": .string(entity.name)])
    }
    func references(_ ids: Set<String>) -> JSONValue {
      .array(ids.sorted().compactMap { nodes[$0].map(reference) })
    }
    guard let id = entryID, let entry = nodes[id], let anchor = entry.anchor else {
      return ["owned": .array([]), "dependencies": .array([])]
    }
    return ["entry": .object(["id": .string(id), "name": .string(entry.name),
      "path": .string(anchor.path), "digest": .string(anchor.digest),
      "startByte": .number(Double(anchor.startByte)), "endByte": .number(Double(anchor.endByte))]),
      "owned": references(owned[id] ?? []), "dependencies": references(dependencies[id] ?? [])]
  }
}
