enum MapRuntimeType: String, CaseIterable {
  case database
  case cache
  case queue
  case objectStorage = "object-storage"
  case website
  case mobileApp = "mobile-app"
  case worker
  case apiGateway = "api-gateway"
  case service
  case api
  case function
  case job
  case scheduler
  case identityProvider = "identity-provider"
  case modelService = "model-service"
  case eventStream = "event-stream"
  case secretStore = "secret-store"
  case searchIndex = "search-index"

  var isStore: Bool {
    switch self {
    case .database, .cache, .queue, .objectStorage, .eventStream, .secretStore, .searchIndex: true
    default: false
    }
  }
}
