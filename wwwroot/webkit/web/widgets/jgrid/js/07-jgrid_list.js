




	/* manipulação dos dados a serem exibidos, retorna objeto com colunas especificas a serem impressas */
	function jgrid_prepare(_nid){

//stdlib.logit("PREPARE["+_nid+"] Call, ordenable=["+jgrid_list[_nid].ordenable+"] ");

		// preparar linhas
		var _list = {};
		jgrid_list[_nid].count = 0;

		if('object'==typeof(jgrid_list[_nid].list)){

			// detectar ordenacao e aplica-la
			// indices serao reprogramados para manter ordenacao

			if(jgrid_list[_nid].ordenable){
				// objeto para armazenar nova lista ordenada
				var _base_list = {};

				//stdlib.logit("PREPARE["+_nid+"] INPUTED...: "+stdlib.debugobj(jgrid_list[_nid].list));

				// construir indice com apenas as chaves da
				// lista verdadeira e os valores da coluna de ordenacao
				var _new_list = {};
				for(var _line_idx in jgrid_list[_nid].list){
					// obter valor de teste
					var _row = jgrid_list[_nid].list[_line_idx];
					_new_list[_line_idx] = _row[jgrid_list[_nid].orderby];
				}

				// ordenar, retornar um array com chaves sequenciais cujos valores
				// sao as chaves da list (_new_list), porem ordenadas pelos valores em _new_list
				var _sorted = stdlib.array_sort_keys(_new_list, jgrid_list[_nid].asc);
			
				// converter key_list em base_list ordenada
				var _nc = 0;

				// metodo com indice nao-sequencial mas ordenado pelo valor, perigo de haver
				// ordenacao pelo navegador
				for(var _kidx in _sorted)
					_base_list[++_nc] = (jgrid_list[_nid].list[_sorted[_kidx]]);
				//-
				jgrid_list[_nid].list = (_base_list);

				//stdlib.logit("PREPARE["+_nid+"] ORDENATED.: "+stdlib.debugobj(jgrid_list[_nid].list));

			}else{
				//stdlib.logit("PREPARE["+_nid+"] ORDER DISABLED");
			}

			// percorrer linha a linha e formatar colunas
			for(var _line_idx in jgrid_list[_nid].list){

				// obter objeto do registro
				var _row_obj = jgrid_list[_nid].list[_line_idx];
				var _row_index = jgrid_list[_nid].index;

				// novo registro com apenas as colunas desejadas
				var _line_reg = {};
				
				// obter colunas
				for(var _colsid in jgrid_list[_nid].cols){

					// valor da coluna
					var _value = _row_obj[_colsid];
					
					// ignorar coluna destruida
					if('object'!=typeof(jgrid_list[_nid].cols[_colsid])) continue;
					
					// traduzir valor, se presentes
					if(typeof(jgrid_list[_nid].cols[_colsid].values)=='object'){
						// valores presentes
						if(typeof(jgrid_list[_nid].cols[_colsid].values[_value])!='undefined'){
							_value = jgrid_list[_nid].cols[_colsid].values[_value];
						}
					}				
					// colocar valor na coluna nessa linha
					if(typeof(_value)==undefined)_value='-';
					_line_reg[_colsid] = _value;
				}

				// colocar linha no final da lista	
				_list[_line_idx] = _line_reg;
				// incrementar numero de registros
				jgrid_list[_nid].count++;

			}

		}else{
			// lista corrompida
			jgrid_list[_nid].list = {};
		}
		return(_list);
	}


