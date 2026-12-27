




	/* manipulação dos dados a serem exibidos, retorna objeto com colunas especificas a serem impressas */
	function jtable_prepare(_nid){

		//stdlib.logit("PREPARE["+_nid+"] Call, ordenable=["+jtable_list[_nid].ordenable+"] ");

		// preparar linhas
		var _list = {};
		jtable_list[_nid].count = 0;

		if('object'==typeof(jtable_list[_nid].list)){

			// detectar ordenacao e aplica-la
			// indices serao reprogramados para manter ordenacao

			if(jtable_list[_nid].ordenable){
				// objeto para armazenar nova lista ordenada
				var _base_list = {};

				//stdlib.logit("PREPARE["+_nid+"] INPUTED...: "+stdlib.debugobj(jtable_list[_nid].list));

				// construir indice com apenas as chaves da
				// lista verdadeira e os valores da coluna de ordenacao
				var _new_list = {};
				for(var _line_idx in jtable_list[_nid].list){
					// obter valor de teste
					var _row = jtable_list[_nid].list[_line_idx];
					_new_list[_line_idx] = _row[jtable_list[_nid].orderby];
				}

				// ordenar, retornar um array com chaves sequenciais cujos valores
				// sao as chaves da list (_new_list), porem ordenadas pelos valores em _new_list
				var _sorted = stdlib.array_sort_keys(_new_list, jtable_list[_nid].asc);

				// converter key_list em base_list ordenada
				var _nc = 0;

				// metodo com indice nao-sequencial mas ordenado pelo valor, perigo de haver
				// ordenacao pelo navegador
				for(var _kidx in _sorted)
					_base_list[++_nc] = (jtable_list[_nid].list[_sorted[_kidx]]);
				//-
				jtable_list[_nid].list = (_base_list);

				//stdlib.logit("PREPARE["+_nid+"] ORDENATED.: "+stdlib.debugobj(jtable_list[_nid].list));

			}else{
				//stdlib.logit("PREPARE["+_nid+"] ORDER DISABLED");
			}


            // variaveis para tratar rodapé
            var f_sum = 0;
            var f_avrsum = 0;
            var f_avr = 0;
            var fcount = {};
            var favrcount = {};
            var fsum = {};
            var favr = {};
            var favracc = {};

            var _lin_n = 0; // contador de linhas

            // descobre campos para aritmeticas
            for(var _colsid in jtable_list[_nid].cols){
                if('object'==typeof(jtable_list[_nid].foots)){
                   // alert(jtable_list[_nid].foots[_colsid].math)
                    for(var _colfid in jtable_list[_nid].foots){
                         // somente colunas escolhidas
                        if (_colsid == _colfid){
                            fcount[_colsid] = 0;
                            fsum[_colsid] = 0.00;
                            favr[_colsid] = 0;
                            favrcount[_colsid] = 0;
                            favracc[_colsid] = 0;
                        }
                    }
                }
            }


            _lin_n = 0;
			// percorrer linha a linha e formata colunas
			for(var _line_idx in jtable_list[_nid].list){
                            _lin_n++;

				// obter objeto do registro
				var _row_obj = jtable_list[_nid].list[_line_idx];
				var _row_index = jtable_list[_nid].index;

				// novo registro com apenas as colunas desejadas
				var _line_reg = {};



				// percorre cada coluna dentra da linha
				for(var _colsid in jtable_list[_nid].cols){


					// valor da coluna
					var _value = _row_obj[_colsid];

                    // tratar rodape
                    // se existir o objeto foots
                    if('object'==typeof(jtable_list[_nid].foots)){
                       // alert(jtable_list[_nid].foots[_colsid].math)

                        for(var _colfid in jtable_list[_nid].foots){

                             // somente colunas escolhidas
                            if (_colsid == _colfid){

                                switch(jtable_list[_nid].foots[_colsid].math){
                                    case 'count':
                                    case 'COUNT':

                                            fcount[_colsid]++;
                                            stdlib.set_html(_nid+'_foot_'+_colsid,jlang('math_qtd')+fcount[_colsid]);
                                            break;

                                    case 'sum':
                                    case 'SUM':
                                            // o valor deve vir formatado em br money do DB
                                            var _vr = stdlib.str_replace('.','',_value);
                                            _vr = stdlib.str_replace(',','.',_vr);

                                             f_sum = stdmoney.somafloat(fsum[_colsid],_vr);
                                             fsum[_colsid]=f_sum;

                                             if(f_sum < "0" || f_sum < 0){    //se negativo valor em vermelho                                                                                                                                       
                                                stdlib.set_html(_nid+'_foot_'+_colsid,'<span style="color: red;" >'+jlang('math_sum')+stdmoney.float2moeda(fsum[_colsid])+'</span>');
                                             }else{
                                                stdlib.set_html(_nid+'_foot_'+_colsid,jlang('math_sum')+stdmoney.float2moeda(fsum[_colsid]));
                                             }

                                            break;
                                            
                                    case 'sum2':
                                    case 'SUM2':
                                            
                                            var _vr  = _value;
                                            _vr = stdlib.toint(_vr);

                                            f_sum = stdmoney.somaINT(fsum[_colsid],_vr);
                                            fsum[_colsid]=f_sum;
                                            
                                            stdlib.set_html(_nid+'_foot_'+_colsid,jlang('math_sum')+fsum[_colsid]);

                                            break;                                                                

                                    case 'avr':
                                    case 'AVR':

                                            favrcount[_colsid]++;
                                            
                                            // o valor deve vir formatado em br money do DB
                                            var _vr = stdlib.str_replace('.','',_value);
                                            _vr = stdlib.str_replace(',','.',_vr);
                                            
                                            f_avrsum = stdmoney.somafloat(favracc[_colsid],_vr);
                                            favracc[_colsid] = f_avrsum;

                                            f_avr = stdmoney.dividefloat(favracc[_colsid],favrcount[_colsid]);

                                            favr[_colsid]=f_avr;
                                            stdlib.set_html(_nid+'_foot_'+_colsid,jlang('math_avr')+stdmoney.float2moeda(favr[_colsid]));

                                        break;

                                }

                            }
                        }
                    }

					// ignorar coluna destruida
					if('object'!=typeof(jtable_list[_nid].cols[_colsid])) continue;

					// traduzir valor, se presentes
					if(typeof(jtable_list[_nid].cols[_colsid].values)=='object'){
						// valores presentes
						if(typeof(jtable_list[_nid].cols[_colsid].values[_value])!='undefined'){
							_value = jtable_list[_nid].cols[_colsid].values[_value];
						}
					}
					// colocar valor na coluna nessa linha
					if(typeof(_value)==undefined)_value='-';
					_line_reg[_colsid] = _value;




				}

				// colocar linha no final da lista
				_list[_line_idx] = _line_reg;
				// incrementar numero de registros
				jtable_list[_nid].count++;

			}


		}else{
			// lista corrompida
			jtable_list[_nid].list = {};
		}
		return(_list);
	}


