

// Funcao para armazenar dados na janela
// dados dependem da existencia da janela, e morrem com ela
// util para armazenar dados durante tarefa continua (next-next)
// e eventos posteriores na mesma janela

// funcao de consulta/armazenamento
function wide_store(_xid, _key, _value){
	var _ret = false;
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
	if('object' != typeof(wide_list[_nid])) return _ret;
	if('number' != typeof(wide_list[_nid].nid)) return _ret;
	if(wide_list[_nid].nid!==_nid) return _ret;
	if('object' != typeof(wide_list[_nid].store)) wide_list[_nid].store={};

	// apagar todas as chaves
	if(_key==='*'){
		wide_list[_nid].store = {};
		return _ret;
	}

	if('undefined'==typeof(_value)){
		// modo consulta
		if('undefined'!=typeof(wide_list[_nid].store[_key])) _ret = wide_list[_nid].store[_key];
	}else{
		// modo escrita
		wide_list[_nid].store[_key] = _ret = (_value);
	}
	return _ret;
}











