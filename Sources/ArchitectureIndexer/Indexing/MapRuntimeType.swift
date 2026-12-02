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

  var isStore: Bool {
    switch self {
    case .database, .cache, .queue, .objectStorage: true
    default: false
    }
  }
}
