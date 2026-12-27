

// Funcao para armazenar dados no item
// dados dependem da existencia da item, e morrem com ela
// util para armazenar dados durante tarefa continua (next-next)
// e eventos posteriores na mesmo item

// funcao de consulta/armazenamento
function jline_store(_xid, _key, _value){
	var _ret = false;
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
	if('object' != typeof(jline_list[_nid])) return _ret;
	if('number' != typeof(jline_list[_nid].nid)) return _ret;
	if(jline_list[_nid].nid!==_nid) return _ret;
	if('object' != typeof(jline_list[_nid].store)) jline_list[_nid].store={};

	// apagar todas as chaves
	if(_key==='*'){
		jline_list[_nid].store = {};
		return _ret;
	}

	if('undefined'==typeof(_value)){
		// modo consulta
		if('undefined'!=typeof(jline_list[_nid].store[_key])) _ret = jline_list[_nid].store[_key];
	}else{
		// modo escrita
		jline_list[_nid].store[_key] = _ret = (_value);
	}
	return _ret;
}



