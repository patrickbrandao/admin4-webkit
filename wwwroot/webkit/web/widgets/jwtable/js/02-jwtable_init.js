
	// função construtora do tab
	function jwtable(sid, input_options){

		// importar objeto: propriedades
		var _jwtable = jwtable_properties(sid, input_options);
		var _nid = _jwtable.nid;

		// limpar caso atual esteja em uso e exportar como GLOBAL
		jwtable_destroy(_nid);
		jwtable_list[_nid] = _jwtable; _jwtable = false;

		// css do tab - DOM SUPERIOR - instalar estilo da tab
		stdlib.css(jwtable_list[_nid].domid, 'jwtable jwtable_'+jwtable_list[_nid].style);

		// colocar estilos definidos no objeto
		stdlib.style(jwtable_list[_nid].domid, jwtable_list[_nid]);

		// construir tab
		jwtable_build(_nid);
		
		// atualizar
		jwtable_set(_nid, jwtable_list[_nid].value);

		return(_nid);		
	}


	// Obter objeto do componente
	function jwtable_component_get(_nid){
		if('object'==typeof(jwtable_list[_nid])) return jwtable_list[_nid];
		return false;
	}
	function jwtable_reply(){
		return false;
	}


	// recaregar tabela
	function jwtable_reload(_xid, _obj){
		var _nid = stdlib.importxid(_xid);
		var _sid = '';
		if('object'!=typeof(jwtable_list[_nid])) return false;
		if('object'!=typeof(_obj)) return false;
		_sid = (jwtable_list[_nid].sid);

		// unir objeto atual com objeto novo
		var _old_obj = (jwtable_list[_nid]);
		var _new_obj = (_old_obj);
		// adicionar novas propriedades as anteriores
		for(var _idx in _obj) _new_obj[_idx] = _obj[_idx];

		// importar objeto: propriedades
		var _jwtable = jwtable_properties(sid, _new_obj);

		// limpar caso atual esteja em uso e exportar como GLOBAL
		jwtable_destroy(_nid);
		jwtable_list[_nid] = _jwtable; _jwtable = false;

		// css do tab - DOM SUPERIOR - instalar estilo da tab
		stdlib.css(jwtable_list[_nid].domid, 'jwtable jwtable_'+jwtable_list[_nid].style);

		// colocar estilos definidos no objeto
		stdlib.style(jwtable_list[_nid].domid, jwtable_list[_nid]);

		// construir tab
		jwtable_build(_nid);

		// atualizar
		jwtable_set(_nid, jwtable_list[_nid].value);

		return(_nid);
	}

	// construir GRID
	function jwtable_build(_nid){
		if(!_nid || 'object' != typeof(jwtable_list[_nid])) return(false);
		var _col;
		// preencher esquema de tags principais
		var	_wdays = {
			'sun': "sunday",		// 0
			'mon': "monday",		// 1
			'tue': "tuesday",		// 2
			'wed': "wednesday",		// 3
			'thu': "thursday",		// 4
			'fri': "friday",		// 5
			'sat': "saturday"		// 6
		};
		if(jwtable_list[_nid].holiday) _wdays ['hol'] = "holiday";

		// montar HTML
		var _html;
		_html = "<table class='jwtable_main' border='0' cellspacing='0' cellpadding='0'>";
	
		/* cabecalhos - spacer, icones de lua sol lua */

		// Linha de icones lua - sol - lua
		_html += "<tr><td class='jwtable_day_null'></td>";
		_html += "<td class='jwtable_day_part jwtable_day_star' onclick='jwtable_part_click("+_nid+", 0);'><span class='"+stdlib.icon_class('star', 'sm')+"'></span></td>";
		_html += "<td class='jwtable_day_part jwtable_day_sun' onclick='jwtable_part_click("+_nid+", 1);'><span class='"+stdlib.icon_class('sun-full', 'sm')+"'></span></td>";
		_html += "<td class='jwtable_day_part jwtable_day_moon' onclick='jwtable_part_click("+_nid+", 2);'><span class='"+stdlib.icon_class('weather-moon-half', 'sm')+"'></span></td>";
		_html += "</tr>";

		// Linha de horarios
		_html += "<tr><td class='jwtable_line_div_labels'></td><td colspan='3' class='jwtable_hcell'>";
		for(_col=0; _col < 24; _col++){
			_html += "<div class='jwtable_hour' ";
			_html += "onclick='jwtable_hour_click(" + _nid + ", " + _col + ");' ";
			_html += ">"+(_col < 10 ? '0' + _col : _col ) + "</div>";
		}
		_html += "</td></tr>";

		// dias da semana - criar linha a linha
		var _row = -1;

		// percorrer dia a dia da semana
		for(var _wk in _wdays){
			_row++;
			var wday = jlang(_wdays[_wk]);
	
			/* inicio da linha */
			_html += "<tr class='jwtable_line'>";
	
			// representar linha - LABEL
			_html += "<td class='jwtable_line jwtable_day_" + _wk + "' nowrap='nowrap'>";
			_html += "<div class='jwtable_label' onclick='jwtable_wday_click("+_nid+","+_row+");'>" + (jwtable_list[_nid].readonly ? "&nbsp;" : "") + wday + "</div>";
			_html += "</td>";

			/* representar linha - ativadores */
			_html += "<td colspan='3' class='jwtable_row_crontrols'>";
			
			// celula a celula da linha
			for(_col=0; _col < 24; _col++){
				var _alt = 'a';
				var _colid = _wk + _col;
				var _class = 'jwtable_cell_nrm';

				// alternar a css de colorido para facilitar a visualizacao
				if(_col%2==0) _class='jwtable_cell_alt';
	
				// calcular tempo para exibir no alt tips
				var _hour = (_col < 10 ? '0'+_col: _col);
				var _time = _hour+':00 - '+_hour+':59';

				// identificador da celula: nid + id da linha + id da celula
				var _tid = 'jwtable_'+_nid + '_' + _row + '_' + _col;
				
				// parametros passados para funcoes de eventos de celula
				var _param = _nid + ", " + _row + ', ' + _col; 
			
				if(jwtable_list[_nid].readonly){
					// celula sem comando
					_html += "<div class='" + _class + "' id='" + _tid + "' title='" + _time + "'></div>";
				}else{
					// celula ATIVA
					_html += "<div class='" + _class + "' ";
					_html += " title='"+_time+"' ";
					_html += "id='" + _tid + "' ";
					_html += "onmousedown='jwtable_cell_down(" + _param + ");' ";
					_html += "onmouseup='jwtable_cell_up(" + _param + ");' ";
					_html += "onmouseover='jwtable_cell_over(" + _param + ");' ";
					_html += "onmouseout='jwtable_cell_out(" + _param + ");' ";
					//_html += "onclick='jwtable_cell_click(" + _param + ");'";
					_html += "></div>";
				}
			}

			/* fim ativadores */
			_html += "</td>";
	
			/* fim da linha */
			_html += "</tr>";
	
		}
	
		/* divisor, borda */
		_html += "<tr><td class='jwtable_line_div_labels'></td><td colspan='3' class='jwtable_line_div'></td></tr>";

		// fim , html construido
		_html += "</table>";

		stdlib.set_html(jwtable_list[_nid].domid, _html);

	}

	// funcao para carregar dados para dentro do agendador
	function jwtable_set(_xid, _serial){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.str2number(_xid);
		if(!jwtable_checkup(_nid)) return -1;
		
		if('string'!=typeof(_serial)){
			// zerar tudo
			
			// abortar
			return -2;
		}
		
		// iniciar decodificacao da sequencia de 01
		var	_ndays = {
			0: 'sun',
			1: 'mon',
			2: 'tue',
			3: 'wed',
			4: 'thu',
			5: 'fri',
			6: 'sat',
			7: 'hol'
		};
		
		// gerar data vazio
		var _data = {};
		for(var i=0; i<8; i++){ _data[i] = {}; for(var j=0; j < 24; j++) _data[i][j]=0; }


		var _nday = 0;
		var _len = stdlib.strlen(_serial);
		var _i = -1; // indice na string
		var _j = 0; // indice da hora do dia
		while(_i < _len){
			_i++;

			//var _it = _serial.substr(_i,1);
			var _it = stdlib.substr(_serial, _i, 1);
			
			// divisor de dia da semana
			if(_it==':'){ _nday++; _j = 0; continue; }
			// byte invalido
			if(_it != '0' && _it != '1') continue;
			_it = (_it=='1'?1:0);

			// coletar dia
			_data[_nday][_j] = _it;
			_j++;
		}
		// aplicar dados na tabela
		jwtable_refresh(_nid, _data);
		
		return 1;
	}

	// funcao para obter string de valores
	function jwtable_get(_xid, _values){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.str2number(_xid);
		if(!jwtable_checkup(_nid)) return false;
		var	_wdays = {
			'sun': "sunday",		// 0
			'mon': "monday",		// 1
			'tue': "tuesday",		// 2
			'wed': "wednesday",		// 3
			'thu': "thursday",		// 4
			'fri': "friday",		// 5
			'sat': "saturday",		// 6
			'hol': "holiday"		// 7
		};
		var _i = 0;
		var _serial = '';
		for(var _wx in _wdays){
			var _slotvalue = jwtable_list[_nid]._data[_i];
			var _str = '';
			for(var _j=0;_j<24;_j++) _str += ('number'==typeof(_slotvalue[_j]) && _slotvalue[_j]?'1':'0');

			// Resumir um dia inteiro desmarcado em apenas 1 zero
			// e omitir zeros a esquerda
			_str = stdlib.rtrim(_str, '0');
			if(_str=='') _str = '0';
			_serial += (_i?':':'') + _str;
			_i++;
		}
		return(_serial);
	}
	
	// sincronizar modo de dados com tabela visual
	function jwtable_refresh(_xid, _data){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.str2number(_xid);
		if(!jwtable_checkup(_nid)) return false;

		// objeto para setar enviado
		if('object'!=typeof(_data)) _data = jwtable_list[_nid]._data;
		
		// analisar
		if('object'!=typeof(_data)) _data = {};
		for(var _row=0; _row<8; _row++){
			if('object'!=typeof(_data[_row])) _data[_row] = {};
			for(var _col=0; _col < 24; _col++){
				if('number'!=typeof(_data[_row][_col])) _data[_row][_col] = 0;
				
				// setar na board
				jwtable_setvalue(_nid, _row, _col, _data[_row][_col]);
				jwtable_cell_sync(_nid, _row, _col);
			}
		}
		
		// salvar
		jwtable_list[_nid]._data = _data;
		
	}
