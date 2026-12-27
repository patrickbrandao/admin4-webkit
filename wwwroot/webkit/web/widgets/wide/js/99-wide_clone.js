// criar nova janela clonada de uma janela existente

function wide_clone(_xid, _sid, _overwrite){
	var _nid = stdlib.importxid(_xid);
	if(!_nid) return(-1);

	// ...janela nem existe!
	if('object'!=typeof(wide_list[_nid])) return(-2);
	if(!wide_list[_nid].clonable) return(-3);
	if('object'!=typeof(_overwrite)) _overwrite = {};
	_sid = stdlib.trim(_sid);
	var new_nid = stdlib.str2number(_sid);
	if('object'==typeof(wide_list[new_nid])) _sid='';
	if(_sid==''){
		_sid = wide_list[_nid].sid + "_copy"+stdlib.rrandom(1000,9999);
		new_nid = stdlib.str2number(_sid);
	}

	// objeto da nova janela
	var new_window = wide_properties(_sid, (wide_list[_nid]));

	// padronizar parametros de overwrite
	var _idx;
	for(_idx in _overwrite) new_window[_idx] = _overwrite[_idx];

	// critica sanatizadora
	var new_sid = _sid;
	new_window.sid = new_sid;
	new_window = wide_properties(new_sid, new_window);

	// clonagem de conteudo
	if(new_window.clone_content) new_window.loadmethod = 'html';

	return(wide(_sid, new_window));
}
