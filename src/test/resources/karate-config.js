function fn() {
  var env = karate.env || 'dev';
  var config = {};

  if (env == 'dev') {
    config.servidor = 'https://servidor_DEV/';
    config.artefacto = 'artefacto/';
    config.baseUrl = 'https://jsonplaceholder.typicode.com';
  } else if (env == 'qa') {
    config.servidor = 'https://servidor_QA/';
    config.artefacto = 'artefacto/';
    config.baseUrl = 'https://jsonplaceholder.typicode.com';
  } else if (env == 'prod') {
    config.servidor = 'https://servidor_PROD/';
    config.artefacto = 'artefacto/';
    config.baseUrl = 'https://jsonplaceholder.typicode.com';
  }

  karate.log('Corriendo en ambiente: ', env);
  karate.configure('connectTimeout', 10000);
  karate.configure('readTimeout', 10000);

  return config;
}