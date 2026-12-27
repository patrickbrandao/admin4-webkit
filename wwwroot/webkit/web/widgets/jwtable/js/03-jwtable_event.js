/*

	gerenciamento de eventos do jwtable

*/















// ------------------- EVENTOS DE COMANDOS NA TABELA -------------------------

	// preencher uma linha inteira com determinado marcador
	function jwtable_row_fill(_nid, _row, _value){
		var _col;
		for(_col=1; _col<=48; _col++){
			jwtable_cell_fill(_nid, _row, _col, _value);
		}
	}

	// preencher uma celula especifica
	function jwtable_cell_fill(_nid, _row, _col, _value){
	
	}

	// Evento de click na linha da semana (click no label)
	function jwtable_wday_click(_nid, _wday){
		if(!jwtable_checkup(_nid)) return;
		var _hour;
		var _actual_value = 0;
		var _new_value = 0;

		// Obter status atual das celulas (supostamente, nao consideramos alteracoes singulares)
		_actual_value = jwtable_list[_nid].wdays[_wday];

		// novo valor para celulas
		_new_value = _actual_value ? 0 : 1;

		// Definir nas celulas
		for(_hour = 0; _hour <= 23; _hour++){
			jwtable_setvalue(_nid, _wday, _hour, _new_value);
			jwtable_cell_sync(_nid, _wday, _hour);				
		}

		// Salvar status na variavel da parte
		jwtable_list[_nid].wdays[_wday] = _new_value;

		return true;
	}

	// Evento de click na hora de coluna
	// hour: 0-23
	function jwtable_hour_click(_nid, _hour){
		if(!jwtable_checkup(_nid)) return;
		var _wday;
		var _actual_value = 0;
		var _new_value = 0;
		var _wdays = 7

		// incluir feriados, 1 linha a mais
		if(jwtable_list[_nid].holiday) _wdays++;

		// Obter status atual das celulas (supostamente, nao consideramos alteracoes singulares)
		_actual_value = jwtable_list[_nid].hours[_hour];

		// novo valor para celulas
		_new_value = _actual_value ? 0 : 1;

		// Definir nas celulas
		for(_wday = 0; _wday < _wdays; _wday++){
			jwtable_setvalue(_nid, _wday, _hour, _new_value);
			jwtable_cell_sync(_nid, _wday, _hour);				
		}

		// Salvar status na variavel da parte
		jwtable_list[_nid].hours[_hour] = _new_value;

		return true;
	}

	// Evento de click na parte de estrela-sol-lua
	// part: 1=estrela [0-7], 2=sol [8-18], 3=lua [19-23]
	function jwtable_part_click(_nid, _part){
		if(!jwtable_checkup(_nid)) return;
		var _hour, _wday;
		var _hour_start = 0;
		var _hour_end = 0;
		var _actual_value = 0;
		var _new_value = 0;
		var _wdays = 7

		// incluir feriados, 1 linha a mais
		if(jwtable_list[_nid].holiday) _wdays++;

		// Obter status atual das celulas (supostamente, nao consideramos alteracoes singulares)
		_actual_value = jwtable_list[_nid].parts[_part];

		// novo valor para celulas
		_new_value = _actual_value ? 0 : 1;

		// Colunas afetadas
		switch(_part){
			case 0: _hour_start = 0; _hour_end = 7; break;
			case 1: _hour_start = 8; _hour_end = 18; break;
			case 2: _hour_start = 19; _hour_end = 23; break;
		}

		// Definir nas celulas
		for(_wday = 0; _wday < _wdays; _wday++){
			for(_hour = _hour_start; _hour <= _hour_end; _hour++){
				jwtable_setvalue(_nid, _wday, _hour, _new_value);
				jwtable_cell_sync(_nid, _wday, _hour);				
			}
		}

		// Salvar status na variavel da parte
		jwtable_list[_nid].parts[_part] = _new_value;

		return true;
	}


// -------------------- EVENTOS ASSOCIADOS A CELULA --------------------------

	// mouse down
	function jwtable_cell_down(_nid, _row, _col){
		if(!jwtable_checkup(_nid)) return;

		// ativar marcacao via mouseover
		jwtable_list[_nid]._overmark = true;
		jwtable_list[_nid]._overset = jwtable_getvalue(_nid, _row, _col);
		jwtable_cell_click(_nid, _row, _col);
	}

	// mouse click up
	function jwtable_cell_up(_nid, _row, _col){
		if(!jwtable_checkup(_nid)) return;
		
		// DESativar marcacao via mouseover
		jwtable_list[_nid]._overmark = false;
	}
	
	// movimentos - ENTRANDO EM CIMA
	function jwtable_cell_over(_nid, _row, _col){
		if(!jwtable_checkup(_nid)) return;
		// obter valor
		var _value = jwtable_getvalue(_nid, _row, _col);
		// identificador da celula: nid + id da linha + id da celula
		var _tid = 'jwtable_'+_nid + '_' + _row + '_' + _col;
		// nome da classe para destaque
		var _class = (_col%2==0 ? 'jwtable_cell_alt_over' : 'jwtable_cell_nrm_over' );
		if(_value) _class += ' jwtable_mark';

		// setar css
		stdlib.css(_tid, _class);
		
		// marcar automaticamente?
		if(jwtable_list[_nid]._overmark){
			//jwtable_cell_click(_nid, _row, _col);
			jwtable_setvalue(_nid, _row, _col, jwtable_list[_nid]._overset?0:1);
			jwtable_cell_sync(_nid, _row, _col);
		}
		
	}
	// movimentos - SAINDO DE CIMA
	function jwtable_cell_out(_nid, _row, _col){
		if(!jwtable_checkup(_nid)) return;
		// obter valor
		var _value = jwtable_getvalue(_nid, _row, _col);
		// identificador da celula: nid + id da linha + id da celula
		var _tid = 'jwtable_'+_nid + '_' + _row + '_' + _col;
		// nome da classe para destaque
		var _class = (_col%2==0 ? 'jwtable_cell_alt' : 'jwtable_cell_nrm' );
		if(_value) _class += ' jwtable_mark';
		// setar css
		stdlib.css(_tid, _class);		
	}
	
	// clique na celula - MARCAR ou DESMARCAR
	function jwtable_cell_click(_nid, _row, _col){
		if(!jwtable_checkup(_nid)) return;
		// obter valor
		var _atv = jwtable_getvalue(_nid, _row, _col);
		jwtable_setvalue(_nid, _row, _col, _atv ? 0 : 1);
		jwtable_cell_sync(_nid, _row, _col);
	}

	// sincronizar valor da celula com os dados armazenados
	function jwtable_cell_sync(_nid, _row, _col){
		// obter valor
		var _value = jwtable_getvalue(_nid, _row, _col);
		// identificador da celula: nid + id da linha + id da celula
		var _tid = 'jwtable_'+_nid + '_' + _row + '_' + _col;
		// nome da classe para destaque
		var _class = (_col%2==0 ? 'jwtable_cell_alt' : 'jwtable_cell_nrm' );
		if(_value) _class += ' jwtable_mark';
		// setar css
		stdlib.css(_tid, _class);
	}



	// coletar valor da celula
	function jwtable_getvalue(_nid, _row, _col){
		var _value = 0;
		if('object'==typeof(jwtable_list[_nid]))
			if('object'==typeof(jwtable_list[_nid]._data))
				if('object'==typeof(jwtable_list[_nid]._data[_row]))
					_value = jwtable_list[_nid]._data[_row][_col];
		return(_value);
	}

	// coletar valor da celula
	function jwtable_setvalue(_nid, _row, _col, _value){
		var _err = 0;
		if('object'==typeof(jwtable_list[_nid])){
			if('object'==typeof(jwtable_list[_nid]._data)){
				if('object'==typeof(jwtable_list[_nid]._data[_row])){
					jwtable_list[_nid]._data[_row][_col] = _value;
				}else{
					_err = 3;
				}
			}else{
				_err = 2;
			}
		}else{
			_err = 1;
		}
		return(_err);
	}





