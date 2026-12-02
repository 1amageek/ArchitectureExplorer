const test=require('node:test');
const assert=require('node:assert/strict');
require('../Sources/ArchitectureGraph/Resources/c4-objects.js');

test('selects object components from typed evidence within the C4 kind',()=>{
  function role(kind,type){
    return C4Objects.resolve({kind,name:'Database service',attributes:{'context.catalogType':type}});
  }
  for(const [type,expected] of Object.entries({service:'service',website:'webApp','mobile-app':'mobileApp',worker:'worker','api-gateway':'gateway',api:'api',function:'function',job:'job',scheduler:'scheduler',
    'identity-provider':'identityProvider','model-service':'modelService'})){
    assert.equal(role('application',type),expected);
    assert.equal(role('dataStore',type),'dataStore');
  }
  for(const [type,expected] of Object.entries({database:'database',cache:'cache',queue:'messageQueue','object-storage':'objectStorage',
    'event-stream':'eventStream','secret-store':'secretStore','search-index':'searchIndex'})){
    assert.equal(role('dataStore',type),expected);
    assert.equal(role('softwareSystem',type),expected);
    assert.equal(role('application',type),'application');
  }
  for(const kind of ['person','softwareSystem','dataArtifact','application','dataStore'])assert.equal(role(kind),kind);
  assert.equal(role('unclassified','database'),'unknown');
});

test('describes the resolved Map role and uses a generic label without typed evidence',()=>{
  const presentation=type=>C4Objects.presentation({kind:'application',name:'Cloud Storage API',attributes:{'context.catalogType':type}});
  assert.deepEqual(presentation('api'),['API','AP']);
  assert.deepEqual(presentation('function'),['Function','Fn']);
  assert.deepEqual(presentation('job'),['Job','J']);
  assert.deepEqual(presentation('scheduler'),['Scheduler','Sc']);
  assert.deepEqual(presentation('identity-provider'),['Identity provider','Id']);
  assert.deepEqual(presentation('model-service'),['Inference service','AI']);
  const store=type=>C4Objects.presentation({kind:'dataStore',attributes:{'context.catalogType':type}});
  assert.deepEqual(store('event-stream'),['Event stream','Ev']);
  assert.deepEqual(store('secret-store'),['Secret store','Ss']);
  assert.deepEqual(store('search-index'),['Search index','Ix']);
  assert.deepEqual(presentation(undefined),['Application','A']);
  assert.deepEqual(presentation('unknown cloud product'),['Application','A']);
});
