

// interface para armazenamento de dados no lado cliente
// - salvar/recuperar em cookies
// - salvar/recuperar em api de html5

// objeto para armazenamento das chaves
web_store = {};

// funcao de consulta/armazenamento
function store(_key, _value){
	var _r = false;
	
	// apagar todas as chaves
	if(_key=='*'){
		web_store={};
		return false;
	}
	

	if('undefined'==typeof(_value)){
		// modo consulta
		if('undefined'!=typeof(web_store[_key])) _r = web_store[_key];
	}else{
		// modo escrita
		web_store[_key] = _r = (_value);
	}
	return(_r);
}