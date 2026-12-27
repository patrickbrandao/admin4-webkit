

	function jgauge(_sid, _config){

		// importar objeto: propriedades
		var _properties = jgauge_properties(_sid, _config);
		var _nid = _properties.nid;

		// exportar objeto
		jgauge_list[_nid]=(_properties); _properties = false;

		// sincronizar valores
		if(jgauge_list[_nid].type=='vgauge' || jgauge_list[_nid].type=='hgauge'){
			// gauge simples
			jgauge_simple_sync_value(_nid);
		
		//}else{
			// gauge composto
		
		}

		// metodo de carregamento remoto json
		if(jgauge_list[_nid].loadmethod=='json')
			jgauge_remote_up(_nid);
		
		


		// construir gauge
		stdlib.set_html(jgauge_list[_nid].domid, jgauge_html(_nid));


		return(_nid);
	}


	// leitura padrao de dados na entrada para atualizacao do gauge
	function jgauge_set(_xid, _data){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.str2number(_xid);
		if('object'!=typeof(jgauge_list[_nid])) return;
		if('object'!=typeof(_data)) return;

		switch(jgauge_list[_nid].type){
			// modos de gauge simples
			case 'vgauge':
			case 'hgauge':
				if('undefined'!=typeof(_data['value'])) jgauge_list[_nid].value = stdlib.tofloat(_data['value']);
				if('undefined'!=typeof(_data['total'])) jgauge_list[_nid].total = stdlib.tofloat(_data['total']);
				jgauge_simple_sync_value(_nid);
				break;
		}
		
		
	}


	// Reiniciar lista vazia na ausencia de componentes
	function jgauge_cleanup(_nid){
		if(!stdlib.objcountobj(jgauge_list)) jgauge_list = {};
	}

	// Limpar registro do componente
	function jgauge_clean(_nid){
		if('undefined'!=typeof(jgauge_list[_nid])) jgauge_list[_nid] = false;
	}

	// Obter objeto do componente
	function jgauge_component_get(_nid){
		if('object'==typeof(jgauge_list[_nid])) return jgauge_list[_nid];
		return false;
	}



// ----------------------------------- FUNCOES DE GAUGE SIMPLES ------------------------------
//jgauge_debug=0;

// calculo de sincronizador de valores
function jgauge_simple_sync_value(_nid, _set_value, _set_total){
	if('object'!=typeof(jgauge_list[_nid])) return;
	
	// caso valor seja passado para SET
	if('number'==typeof(_set_value)) jgauge_list[_nid].value = (_set_value);
	if('number'==typeof(_set_total)) jgauge_list[_nid].total = (_set_total);


	var _pc = 0;
	var _total = stdlib.tofloat(jgauge_list[_nid].total);
	var _value = stdlib.tofloat(jgauge_list[_nid].value);

	// valor total padrao
	//if(!_total) _total = 100;
	
	// 100% - total
	//   x% - value
	// 
	// x = (100% * value) / total
	// 
	// 
	if(_total) _pc = (100 * _value) / _total;
	if(_pc>100) _pc = 100;
	if(_pc < 0) _pc = 0;
	
	// converter para inteiro
	_pc = stdlib.toint(_pc);

	// atualizar porcentagem
	jgauge_list[_nid]._pc = (_pc);
	
	// tamanho de percurso para preenchimento
	var _s = jgauge_list[_nid].height;
	if(jgauge_list[_nid].type=='hgauge') _s = jgauge_list[_nid].width;
	
	// atualizar medidores do gauge
	var _fs = stdlib.perc(_s, jgauge_list[_nid]._pc, true);
	if(_fs > _s-2) _fs-=2;	// margem de 1px superior

	var _as = stdlib.perc(_s, jgauge_list[_nid]._avg, true);
	if(_as > _s-2) _as-=2;	// margem de 1px superior
	
	// novo valor
	//var _nv = {height: _fs ? _fs : 1};
	var _nv = {height: _fs};
	//if(jgauge_list[_nid].type=='hgauge') _nv = {width: _fs ? _fs : 1 };
	if(jgauge_list[_nid].type=='hgauge') _nv = {width: _fs };

	//var _na = {height: _as ? _as : 1 };
	var _na = {height: _as };
	if(jgauge_list[_nid].type=='hgauge')
		_na = {width: _as };
		// _na = {width: _as ? _as : 1 };
	//-


	stdlib.style( jgauge_list[_nid]._fill_id, _nv);
	stdlib.style( jgauge_list[_nid]._avg_id,  _na);

	//if(jgauge_debug)stdlib.logit("VALUE="+_value+" TOTAL="+_total+" PC="+_pc+" NV="+stdlib.debugobj(_nv)+" NA="+stdlib.debugobj(_na));

	// atualizar media
	// empilhar na fila de medias antigas simples
	jgauge_simple_queue_value(_nid, _pc);

	// atualizar valor
	if(jgauge_list[_nid].show_value)
		stdlib.set_html(jgauge_list[_nid]._label_id, _pc+(jgauge_list[_nid].perc?'%':''));
	//-

}

// enfileiramento padrao
function jgauge_simple_queue_value(_nid, _pc){
	var _j;
	var _t = 0;
	var _c = 0;
	
	// mover valores para o final (perda do ultimo elemento)
	//for(_j = 0; _j < jgauge_list[_nid]._avg_size -1; _j++)
	//	jgauge_list[_nid]._last[_j+1] = (jgauge_list[_nid]._last[_j]);

	for(_j = jgauge_list[_nid]._avg_size -1; _j >= 0; _j--)
		jgauge_list[_nid]._last[_j] = (jgauge_list[_nid]._last[_j-1]);
	// -

	// novo valor
	jgauge_list[_nid]._last[0] = _pc;
	
	// somar valores
	for(_j = 0; _j < jgauge_list[_nid]._avg_size; _j++)
		if('number'==typeof(jgauge_list[_nid]._last[_j])){
			_t+= jgauge_list[_nid]._last[_j];
			_c++;
		}
	// -

	// media
	jgauge_list[_nid]._avg = 0;
	if(_c && _t) jgauge_list[_nid]._avg = stdlib.toint(_t/_c);

	
}






