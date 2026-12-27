/*

	Biblioteca padrao com funções genericas de uso global

*/


/* ---------------------- Classes basicas ------------------------ */

// objeto container de todas as funcoes genericas
//
// [BUG-42] declaracao do container global
// ANTES: "N = stdlib = {...}" - atribuicao a dois identificadores nunca
//        declarados. Funciona apenas por tolerancia do modo nao-estrito: se
//        QUALQUER arquivo concatenado antes deste (o make.sh gera um sdk.js
//        unico) passar a comecar com "use strict", esta linha dispara
//        ReferenceError e o SDK inteiro deixa de carregar.
// AGORA: declaracao explicita com var (mesma global, sobrevive ao modo
//        estrito). O apelido curto 'N' e a publicacao em window sao feitos
//        no fim do arquivo, junto aos demais aliases.
var stdlib = {
	// [BUG-43] getversion()
	// ANTES: devolvia o marcador literal 'V_003_SDK_VERSION' em qualquer
	//        ambiente - nenhuma etapa do build substituia o texto, entao nao
	//        havia como saber a versao do SDK instalada num container.
	// AGORA: o marcador continua no fonte, mas o make.sh passou a substitui-lo
	//        na geracao do pacote (passo 6b do make.sh). Em desenvolvimento
	//        (sdk_load) o texto permanece literal, o que ja identifica
	//        "rodando a partir do fonte".
	// Sem mudanca de comportamento no codigo: nao ha getversion_legacy().
	getversion: function(){ return 'V_003_SDK_VERSION' },

// funçoes de tipos
	isstring: function(_mixed_var){return(typeof(_mixed_var)=='string'?1:0);},
	isnumber: function(_mixed_var){return(typeof(_mixed_var)=='number'?1:0);},
	isfunction: function(_mixed_var){return(typeof(_mixed_var)=='function'?1:0);},
	isobject: function(_mixed_var){return(typeof(_mixed_var)=='object'?1:0);},
	isbool: function(_mixed_var){return(typeof(_mixed_var)=='boolean'?1:0);},
	isfalse: function(_mixed_var){return(typeof(_mixed_var)=='boolean'&&!_mixed_var?1:0);},
	istrue: function(_mixed_var){return(typeof(_mixed_var)=='boolean'&&_mixed_var?1:0);},
	isundef: function (_mixed_var){return(typeof(_mixed_var)=='undefined'?1:0);},

	// chamar funcao da variavel
	fcall: function(_mixed_var, _mixed_arg){ if(typeof(_mixed_var)=='function') _mixed_var(_mixed_arg); },

	// retorna true se a variavel for inutil ou falsa
	// tipo boleano: se for false
	// tipo string: se for vazia
	// tipo numero: se for zero
	// tipo object: se for objeto vazio (sem propriedades)
	// tipo undefined
	// 
	// todos os demais casos retorna false, pois a variavel contem valor util
	// 
	// [BUG-48] nothing()
	// ANTES: no ramo 'object' a funcao contava as propriedades enumeraveis;
	//        objetos nativos (Date, RegExp, nos DOM) nao tem nenhuma, entao
	//        eram classificados como "vazio" e descartados silenciosamente.
	// AGORA: Date, RegExp e nos DOM (nodeType) sao reconhecidos como valor
	//        util antes da contagem de chaves. Os demais casos continuam
	//        identicos: 0, '', {}, [] e null seguem sendo "nada" (documentado
	//        acima - e' o equivalente ao empty() do PHP).
	// Comportamento antigo preservado em stdlib.nothing_legacy().
	nothing: function(_mixed_var){
		var _loc1 = (_mixed_var);
		var _loc2 = typeof(_mixed_var);
		var _loc_c = 0;
		switch(_loc2){
			case 'undefined': return true; break;
			case 'number':
			case 'boolean':
				if(!_loc1) return true;
				break;
			case 'string':
				if(_loc1=='') return true;
				break;
			case 'object':
				if(_loc1==null) return true;
				// objetos nativos guardam o estado em slots internos e
				// propriedades nao-enumeraveis: contar chaves diria "vazio"
				if(_loc1 instanceof Date) return false;
				if(_loc1 instanceof RegExp) return false;
				if('undefined'!=typeof(_loc1.nodeType)) return false;
				for(var _i in _loc1) _loc_c++;
				if(!_loc_c) return true;
				break;
		}
		// variavel util
		return false;
	},

	// versao original de nothing() - ver BUG-48.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: devolve true para new Date(), /regex/ e nos DOM.
	nothing_legacy: function(_mixed_var){
		var _loc1 = (_mixed_var);
		var _loc2 = typeof(_mixed_var);
		var _loc_c = 0;
		switch(_loc2){
			case 'undefined': return true; break;
			case 'number':
			case 'boolean':
				if(!_loc1) return true;
				break;
			case 'string':
				if(_loc1=='') return true;
				break;
			case 'object':
				if(_loc1==null) return true;
				for(var _i in _loc1) _loc_c++;
				if(!_loc_c) return true;
				break;
		}
		// variavel util
		return false;
	},

	// [BUG-48] teste ESTRITO de existencia: so undefined e null sao vazios.
	// Para "valor inutil" (0, '', {}) use stdlib.nothing().
	// Sem mudanca de comportamento: nao ha empty_legacy().
	empty: function(_mixed_var){
		var _loc1=_mixed_var;
		var _loc2 = typeof(_mixed_var);
		if(_loc2=='undefined')return true;
		if(_loc1==null)return true;
		return false;
	},
	
	// garantir desassociacao entre variaveis
	//
	// [BUG-04] unlink()
	// ANTES: o ramo 'object' chamava objcopy() sem excecao; como
	//        typeof null == 'object', unlink(null) devolvia {} e destruia o
	//        sentido de "campo sem valor" em qualquer configuracao ou JSON.
	// AGORA: null e' devolvido como null. Os demais tipos nao mudaram (a copia
	//        de objeto/array agora e' feita pelo objcopy() corrigido, que
	//        preserva arrays e nao estoura a pilha com referencia circular).
	// Comportamento antigo preservado em stdlib.unlink_legacy().
	unlink: function(_mixed_var){
		var _loc1 = typeof(_mixed_var);
		var _loc2 = undefined;
		switch(_loc1){
			case 'number':
				_loc2 = (_mixed_var + 0);
				break;
			case 'string':
				_loc2 = (""+_mixed_var);
				break;
			case 'object':
				// null tem typeof 'object' mas nao e' copiavel
				_loc2 = (_mixed_var===null ? null : stdlib.objcopy(_mixed_var));
				break;
			case 'boolean':
				_loc2 = (_mixed_var?true:false);
				break;
			case 'function':
				_loc2 = (_mixed_var);
				break;
			default:
				break;
		}
		return(_loc2);
	},

	// versao original de unlink() - ver BUG-04.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: devolve {} para null e usa objcopy_legacy(), que estoura a pilha
	// com referencia circular e converte array em objeto.
	unlink_legacy: function(_mixed_var){
		var _loc1 = typeof(_mixed_var);
		var _loc2 = undefined;
		switch(_loc1){
			case 'number':
				_loc2 = (_mixed_var + 0);
				break;
			case 'string':
				_loc2 = (""+_mixed_var);
				break;
			case 'object':
				_loc2 = stdlib.objcopy_legacy(_mixed_var);
				break;
			case 'boolean':
				_loc2 = (_mixed_var?true:false);
				break;
			case 'function':
				_loc2 = (_mixed_var);
				break;
			default:
				break;
		}
		return(_loc2);
	},

	// [BUG-03] objjoin()
	// ANTES: 1) quando o primeiro argumento nao era objeto, devolvia o PROPRIO
	//           objeto prototipo (por referencia) - quem escrevesse no retorno
	//           corrompia o padrao de todas as instancias seguintes do widget;
	//        2) quando o prototipo esperava objeto e o valor informado era um
	//           tipo simples, a chave virava {} e todos os defaults daquele
	//           ramo eram perdidos (a recursao logo abaixo nao rodava, porque o
	//           teste usa o tipo ANTIGO do valor).
	// AGORA: 1) devolve sempre uma COPIA do prototipo (via unlink);
	//        2) tipo simples no lugar de objeto assume integralmente o padrao;
	//        3) null (typeof 'object') nao entra mais na recursao.
	// Comportamento antigo preservado em stdlib.objjoin_legacy().
	objjoin: function(_object, _proto_object){
		var _ret = {};
		var _loc1;
		// programador nao passou objeto original (ou ele acha que passou!), retornar objeto padrao
		// ATENCAO: devolver COPIA - retornar o proto por referencia faz todas as
		// instancias compartilharem (e corromperem) o mesmo objeto de configuracao
		if('object'!=typeof(_object) || _object===null) return(stdlib.unlink(_proto_object));

		// copiar objeto original
		_ret = stdlib.unlink(_object);

		// programador nao enviou obj prototipo
		if('object'!=typeof(_proto_object) || _proto_object===null) return(_ret);

		// programador enviou tudo ok, instalar propriedades prototipo
		for(_loc1 in _proto_object){
			var _tof_std = typeof(_proto_object[_loc1]);
			var _tof_orig = typeof(_ret[_loc1]);

			// verificar se essa chave esta no objeto original
			if('undefined'==_tof_orig){
				// Objeto original nao continha a chave, instalar chave prototipo
				_ret[_loc1] = stdlib.unlink(_proto_object[_loc1]);
				continue;
			}

			// chave presente no objeto original, comparar tipos
			if('function'!=_tof_orig && _tof_std != _tof_orig){
				// temos problemas de tipo, converter valor original para tipo prototipo
				switch(_tof_std){
					case 'number':
						_ret[_loc1] = stdlib.tofloat(_ret[_loc1]);
						break;
					case 'string':
						_ret[_loc1] = stdlib.tostring(_ret[_loc1]);
						break;
					case 'boolean':
						_ret[_loc1] = stdlib.tobool(_ret[_loc1]);
						break;
					case 'object':
						// tipo simples nao vira objeto: assumir integralmente o padrao
						// (antes gerava {} e perdia todos os defaults do ramo)
						_ret[_loc1] = stdlib.unlink(_proto_object[_loc1]);
						continue;
						break;
					case 'function':
						_ret[_loc1] = _ret[_loc1].toString();
						break;
				} // switch
			} // if

			// valor do tipo objeto em ambos, chamar recursivo
			// (_ret[_loc1]!==null impede recursao com null, que tem typeof 'object')
			if('object' == _tof_orig && 'object' == _tof_std && _ret[_loc1]!==null){
				_ret[_loc1] = stdlib.objjoin( _ret[_loc1], _proto_object[_loc1]);
			}

		} // for
		return(_ret);
	}, // function

	// versao original de objjoin() - ver BUG-03.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: devolve o prototipo POR REFERENCIA quando _object nao e' objeto,
	// e troca sub-objeto padrao por {}. Usa as demais funcoes _legacy para
	// reproduzir exatamente o comportamento anterior.
	objjoin_legacy: function(_object, _proto_object){
		var _ret = {};
		var _loc1;
		// programador nao passou objeto original (ou ele acha que passou!), retornar objeto padrao
		if('object'!=typeof(_object)) return(_proto_object);

		// copiar objeto original
		_ret = stdlib.unlink_legacy(_object);

		// programador nao enviou obj prototipo
		if('object'!=typeof(_proto_object)) return(_ret);

		// programador enviou tudo ok, instalar propriedades prototipo
		for(_loc1 in _proto_object){
			var _tof_std = typeof(_proto_object[_loc1]);
			var _tof_orig = typeof(_ret[_loc1]);

			// verificar se essa chave esta no objeto original
			if('undefined'==_tof_orig){
				// Objeto original nao continha a chave, instalar chave prototipo
				_ret[_loc1] = stdlib.unlink_legacy(_proto_object[_loc1]);
				continue;
			}

			// chave presente no objeto original, comparar tipos
			if('function'!=_tof_orig && _tof_std != _tof_orig){
				// temos problemas de tipo, converter valor original para tipo prototipo
				switch(_tof_std){
					case 'number':
						_ret[_loc1] = stdlib.tofloat(_ret[_loc1]);
						break;
					case 'string':
						_ret[_loc1] = stdlib.tostring(_ret[_loc1]);
						break;
					case 'boolean':
						_ret[_loc1] = stdlib.tobool_legacy(_ret[_loc1]);
						break;
					case 'object':
						// erro, objeto vario, nao tem como converter um tipo simples em objeto
						_ret[_loc1] = {};
						break;
					case 'function':
						_ret[_loc1] = _ret[_loc1].toString();
						break;
				} // switch
			} // if

			// valor do tipo objeto em ambos, chamar recursivo
			if('object' == _tof_orig && 'object' == _tof_std){
				_ret[_loc1] = stdlib.objjoin_legacy( _ret[_loc1], _proto_object[_loc1]);
			}

		} // for
		return(_ret);
	}, // function

	// garantir variavel com certo tipo e variavel default
	// caso var nao seja do mesmo tipo de default, usar-se-a default
	var_default: function(_input, _std_value){
		var _loc1 = typeof(_input);
		var _loc2 = typeof(_std_value);
		if(_loc2!='undefined')if(_loc2!=_loc1) _input = _std_value;
		return(_input);
	},

	// contar numero de elementos em um objeto
	objcount: function(_input_object){
		if('object'!=typeof(_input_object)) return 0;
		var _count=0;
		var _loc1;
		for(_loc1 in _input_object) _count++;
		return(_count);
	},

	// contar numero de elementos em um objeto cujos filhos sao objetos
	objcountobj: function(_input_object){
		if('object'!=typeof(_input_object)) return 0;
		var _count=0;
		var _loc1;
		for(var _loc1 in _input_object) if('object'==typeof(_input_object[_loc1])) _count++;
		return(_count);
	},

	// localizar indices alterados num objeto lista
	// retorno:
	//
	//  - lista contendo juncao de indices, os valores
	//    de cada indice vai indicar a diferenca:
	//      0 = indice presente em ambos
	//      1 = indice apareceu na nova lista
	//      2 = indice nao consta mais na nova lista
	//
	// [BUG-09] obj_diff_index()
	// ANTES: a deteccao de lista usava so typeof; como typeof null == 'object',
	//        uma lista null era tratada como valida e o bloco de comparacao
	//        fazia null[_idx] -> TypeError. Incoerencia gritante: undefined
	//        funcionava, null derrubava a chamada.
	// AGORA: null e' tratado como lista inexistente, exatamente como undefined
	//        (todos os itens da outra lista viram 1=novo ou 2=removido).
	// Comportamento antigo preservado em stdlib.obj_diff_index_legacy().
	obj_diff_index: function(_act_list, _new_list){
		var _ret = {};
		var _stdv = 0;
		// null tem typeof 'object' mas nao aceita leitura de propriedade
		var _act_isobj = ('object'==typeof(_act_list) && _act_list!==null);
		var _new_isobj = ('object'==typeof(_new_list) && _new_list!==null);

		// Se nenhuma das lista e' objeto, nada a fazer
		if(!_act_isobj && !_new_isobj) return _ret;

		// Se a primeira lista nao for objeto, todos os itens da
		// nova lista sao novos itens
		if(!_act_isobj) _stdv = 1; // nao ha lista antiga, todos sao novos
		if(!_new_isobj) _stdv = 2; // nao ha lista nova, todos foram deletados

		// Juntar indices
		if(_act_isobj) for(var _idx in _act_list) _ret[_idx] = _stdv;
		if(_new_isobj) for(var _idx in _new_list) _ret[_idx] = _stdv;

		// Comparar listas
		if(_act_isobj && _new_isobj){
			for(var _idx in _ret){
				// Procurar indice na lista antiga,
				// se indice nao esta na lista antiga, logo ele e' novo
				if('undefined'==typeof(_act_list[_idx])) _ret[_idx] = 1;

				// Procurar indice na lista nova,
				// se indice nao esta na lista nova, logo ele foi removido
				if('undefined'==typeof(_new_list[_idx])) _ret[_idx] = 2;
			}
		}
		return _ret;
	},

	// versao original de obj_diff_index() - ver BUG-09.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: dispara TypeError quando uma das listas e' null.
	obj_diff_index_legacy: function(_act_list, _new_list){
		var _ret = {};
		var _stdv = 0;
		var _act_isobj = ('object'==typeof(_act_list));
		var _new_isobj = ('object'==typeof(_new_list));

		// Se nenhuma das lista e' objeto, nada a fazer
		if(!_act_isobj && !_new_isobj) return _ret;

		// Se a primeira lista nao for objeto, todos os itens da
		// nova lista sao novos itens
		if(!_act_isobj) _stdv = 1; // nao ha lista antiga, todos sao novos
		if(!_new_isobj) _stdv = 2; // nao ha lista nova, todos foram deletados

		// Juntar indices
		if(_act_isobj) for(var _idx in _act_list) _ret[_idx] = _stdv;
		if(_new_isobj) for(var _idx in _new_list) _ret[_idx] = _stdv;

		// Comparar listas
		if(_act_isobj && _new_isobj){
			for(var _idx in _ret){
				if('undefined'==typeof(_act_list[_idx])) _ret[_idx] = 1;
				if('undefined'==typeof(_new_list[_idx])) _ret[_idx] = 2;
			}
		}
		return _ret;
	},

	// transferencia de objeto sem link
	//
	// [BUG-04] objcopy()
	// ANTES: 1) sem controle de ciclo - qualquer estrutura com referencia para
	//           si mesma (no DOM, objeto de widget com ponteiro para o pai)
	//           derrubava a copia com RangeError;
	//        2) null virava {} (typeof null == 'object');
	//        3) array virava objeto, perdendo .length, .push(), .join() e o
	//           teste instanceof Array.
	// AGORA: 1) lista de objetos ja visitados corta a recursao circular;
	//        2) null e' copiado como null;
	//        3) array e' copiado como array.
	// _seen: uso interno, lista de objetos ja visitados (protecao contra ciclo)
	// Comportamento antigo preservado em stdlib.objcopy_legacy().
	objcopy: function(_input_object, _seen){
		var _loc1;
		var _loc2;
		var _i;
		if('object'!=typeof(_input_object) || _input_object===null) return({});

		// preservar arrays como arrays
		_loc1 = (_input_object instanceof Array ? [] : {});

		// protecao contra referencia circular (DOM, objetos com ponteiro para o pai)
		_seen = (_seen instanceof Array ? _seen : []);
		for(_i=0; _i<_seen.length; _i++) if(_seen[_i]===_input_object) return(_loc1);
		_seen.push(_input_object);

		for(_loc2 in _input_object){
			var _v = _input_object[_loc2];
			if('object'==typeof(_v) && _v!==null){
				_loc1[_loc2] = stdlib.objcopy(_v, _seen);
			}else{
				_loc1[_loc2] = _v;	// null, numero, string, boolean e funcao por referencia
			}
		}
		return(_loc1);
	},

	// versao original de objcopy() - ver BUG-04.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: estoura a pilha (RangeError) com referencia circular, converte
	// null em {} e array em objeto.
	objcopy_legacy: function(_input_object){
		var _loc1 = {};
		var _loc2;
		if(typeof(_input_object)=='object')
			for(_loc2 in _input_object)
				_loc1[_loc2] = ( 'object'==typeof(_input_object[_loc2]) ? stdlib.objcopy_legacy(_input_object[_loc2]) : _input_object[_loc2]);
		return(_loc1);
	},

	// funcoes de string
	tostring: function(_mixed_var){
		var _loc1 = typeof(_mixed_var);
		switch(_loc1){
			case 'undefined': return('');
			case 'number': return( isNaN(_mixed_var) ? '' :_mixed_var.toString(10) );
			case 'string': return(_mixed_var);
			case 'boolean': return( _mixed_var ? 'true' : 'false');
			case 'object': return(stdlib.debugobj(_mixed_var));
			case 'function': return(_mixed_var.toString());
		}
		return '';
	},

	// verificar se a str esta contida
	//
	// [BUG-19] instr()
	// ANTES (e AGORA, sem alteracao): devolve 0 tanto para "encontrado na
	//   posicao 0" quanto para "nao encontrado"; o parametro start devolve
	//   posicao RELATIVA ao corte; e do_cmp booleano cai sempre no mesmo ramo
	//   (true e false ignoram maiusculas).
	// A funcao NAO foi alterada de proposito: instr() esta em sdk.js, carregado
	//   por dezenas de modulos Admin4, e trocar o retorno para -1 quebraria
	//   todos de uma vez. A correcao e' ADITIVA: use stdlib.strfind() em codigo
	//   novo e migre os chamadores um a um.
	// Como nada mudou, nao existe instr_legacy() - instr() E' a versao antiga.
	instr: function(_string,_substring,do_cmp,start){
		_string = stdlib.tostring(_string);
		_substring = stdlib.tostring(_substring);
		if(start) _string = _string.substring(start,_string.length);
		switch(typeof(do_cmp)){
			case 'undefined': case 'boolean':
				_string = _string.toLowerCase();
				_substring = _substring.toLowerCase();
				break;
		}
		if(_string.indexOf(_substring) > -1) return(_string.indexOf(_substring));
		return 0;
	},

	// [BUG-19] busca de substring com retorno nao-ambiguo (funcao NOVA)
	//   _case_sensitive : true  = diferencia maiusculas
	//                     false = ignora maiusculas (padrao)
	//   _start          : posicao inicial da busca
	// retorno: posicao ABSOLUTA na string original, ou -1 se nao encontrado
	// Substitui instr() em codigo novo: 0 aqui significa apenas "achou no
	// inicio", nunca "nao achou".
	strfind: function(_string, _substring, _case_sensitive, _start){
		_string = stdlib.tostring(_string);
		_substring = stdlib.tostring(_substring);
		_start = stdlib.toint(_start);
		if(!_case_sensitive){
			_string = _string.toLowerCase();
			_substring = _substring.toLowerCase();
		}
		return(_string.indexOf(_substring, _start));
	},

	// [BUG-02] rtrim() / ltrim() / trim()
	// ANTES: 1) com _tbyte vazio (''), charAt() tambem devolve '' e a condicao
	//           nunca deixava de ser verdadeira - laco infinito, aba travada;
	//        2) rtrim/ltrim nao convertiam a entrada: qualquer valor que nao
	//           fosse string (numero vindo de getvalue, null) disparava
	//           TypeError em charAt();
	//        3) ltrim usava replace(), que varre a string inteira a cada
	//           caractere removido (O(n^2)).
	// AGORA: 1) token vazio devolve a string sem alteracao;
	//        2) entrada nao-string e' convertida com tostring(), como em trim();
	//        3) ltrim corta com substr(1) - mesmo resultado, custo O(1) por corte.
	// Nenhum resultado que hoje funciona muda.
	// Comportamento antigo preservado em rtrim_legacy/ltrim_legacy/trim_legacy.
	rtrim: function(_string,_tbyte){
		if('undefined'==typeof(_tbyte)) _tbyte = " ";
		if('string'!=typeof(_string)) _string = stdlib.tostring(_string);
		// token vazio nao remove nada (evita laco infinito)
		if(_tbyte === '') return(_string);
		while(_string.charAt((_string.length -1))==_tbyte)_string=_string.substr(0,_string.length-1);
		return(_string);
	},
	ltrim: function(_string,_tbyte){
		if('undefined'==typeof(_tbyte)) _tbyte = " ";
		if('string'!=typeof(_string)) _string = stdlib.tostring(_string);
		if(_tbyte === '') return(_string);
		// substr e' O(1) por corte; replace() varria a string inteira a cada volta
		while(_string.length && _string.charAt(0)==_tbyte) _string=_string.substr(1);
		return(_string);
	},

	trim: function(_string,_tbyte){
		if('undefined'==typeof(_tbyte)) _tbyte = " ";
		if(typeof(_string)!='string') _string = stdlib.tostring(_string);
		if(_tbyte === '') return(_string);
		// rtrim
		while(_string.charAt((_string.length -1))==_tbyte) _string=_string.substr(0,_string.length-1);
		// ltrim
		while(_string.length && _string.charAt(0)==_tbyte) _string=_string.substr(1);
		return(_string);
	},

	// versoes originais de rtrim/ltrim/trim - ver BUG-02.
	// Mantidas para redirecionamento em caso de regressao.
	// ATENCAO: travam (laco infinito) com _tbyte vazio; rtrim_legacy e
	// ltrim_legacy disparam TypeError com entrada que nao seja string.
	rtrim_legacy: function(_string,_tbyte){
		if('undefined'==typeof(_tbyte)) _tbyte = " ";
		while(_string.charAt((_string.length -1))==_tbyte)_string=_string.substr(0,_string.length-1);
		return(_string);
	},
	ltrim_legacy: function(_string,_tbyte){
		if('undefined'==typeof(_tbyte)) _tbyte = " ";
		while(_string.charAt(0)==_tbyte)_string=_string.replace(_string.charAt(0),"");
		return(_string);
	},
	trim_legacy: function(_string,_tbyte){
		if('undefined'==typeof(_tbyte)) _tbyte = " ";
		if(typeof(_string)!='string') _string = stdlib.tostring(_string);
		// rtrim
		while(_string.charAt((_string.length -1))==_tbyte) _string=_string.substr(0,_string.length-1);
		// ltrim
		while(_string.charAt(0)==_tbyte) _string=_string.replace(_string.charAt(0),"");
		return(_string);
	},

	// [BUG-02b] remove todo espaco em branco (espaco, tab, CR, LF, FF, NBSP)
	// das duas pontas - funcao NOVA. NAO altera trim(), que continua removendo
	// apenas o caractere informado: use esta quando precisar do comportamento
	// do trim() do PHP.
	trim_ws: function(_string){
		if('string'!=typeof(_string)) _string = stdlib.tostring(_string);
		return(_string.replace(/^[\s ]+|[\s ]+$/g, ''));
	},

	// [BUG-34] substr()
	// ANTES: copiada de biblioteca de compatibilidade PHP 5, devolvia false
	//        (booleano) quando start caia fora da string ou o fim vinha antes
	//        do inicio - e o chamador quebrava em .length/.toUpperCase().
	//        start negativo alem do tamanho tambem devolvia false.
	// AGORA: devolve SEMPRE string (o PHP 8 tambem devolve "" nesses casos);
	//        start negativo alem do tamanho e' limitado em 0, como no PHP 8.
	//        As variaveis i/allBMP/es/el/se/ret, resquicio da biblioteca
	//        original e nunca usadas, foram removidas.
	// ATENCAO: nao afeta o String.prototype.substr nativo (_string.substr(...)).
	// Comportamento antigo preservado em stdlib.substr_legacy().
	substr: function(str, start, len) {
		str += '';
		var end = str.length;

		start = stdlib.toint(start);
		if (start < 0)start += end;
		// PHP >= 8 limita em 0 no lugar de falhar
		if (start < 0) start = 0;
		end = ('undefined' == typeof(len) ? end : (len < 0 ? len + end : len + start));
		// Sempre devolver STRING: o retorno false (PHP 5) derrubava os chamadores
		// em .length/.toUpperCase().
		if(start >= str.length || start > end) return '';
		return str.slice(start, end);
	},

	// versao original de substr() - ver BUG-34.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: devolve false (booleano) fora da faixa.
	substr_legacy: function(str, start, len) {
		var i = 0;
		var allBMP = true;
		var es = 0;
		var el = 0;
		var se = 0;
		var ret = '';
		str += '';
		var end = str.length;

		if (start < 0)start += end;
		end = ('undefined' == typeof(len) ? end : (len < 0 ? len + end : len + start));
		// PHP returns false if start does not fall within the string.
		// PHP returns false if the calculated end comes before the calculated start.
		// PHP returns an empty string if start and end are the same.
		// Otherwise, PHP returns the portion of the string from start to end.
		return start >= str.length || start < 0 || start > end ? !1 : str.slice(start, end);
	},

	strpos: function(_string,_substring,_offset){
		var _loc1=(_string+'').indexOf(_substring,(_offset||0));
		return _loc1===-1?false:_loc1;
	},

	strtoupper: function(_string){
		if(typeof(_string)!='string') _string=stdlib.tostring(_string);
		return _string.toUpperCase();
	},

	strtolower: function(_string){
		if(typeof(_string)!='string') _string=stdlib.tostring(_string);
		return _string.toLowerCase();
	},

	strlen: function(_string){
		if('string'!=typeof(_string)) _string = stdlib.tostring(_string);
		return _string.length;
		/*
		if('number'==typeof(_string)) _string=""+_string;
		if('boolean'==typeof(_string)) _string=(_string?"true":"false");
		if('string'==typeof(_string)) return _string.length; return 0;
		*/
	},

	// retorna byte pelo codigo
	chr: function(_byte_number){
		if (_byte_number>0xFFFF){
			_byte_number-=0x10000;
			return String.fromCharCode(0xD800+(_byte_number>>10),0xDC00+(_byte_number&0x3FF));
		}
		return String.fromCharCode(_byte_number);
	},

	// [BUG-01] str_replace()
	// ANTES: laco while(indexOf(_find_string)>-1) chamando replace(), que troca
	//        apenas a PRIMEIRA ocorrencia. Se o texto de substituicao contivesse
	//        o texto procurado ('%' -> '%25', '&' -> '&amp;'), a condicao nunca
	//        deixava de ser verdadeira - laco infinito, 100% de CPU, aba travada.
	//        Com _find_string vazio o travamento era garantido (indexOf('') = 0).
	// AGORA: split()/join() troca TODAS as ocorrencias em uma unica passada, sem
	//        reprocessar o resultado; texto procurado vazio devolve a entrada.
	//        Para toda entrada em que a versao antiga terminava, o resultado e'
	//        identico (substituicao global, literal, sem regex) - e mais rapida.
	// Comportamento antigo preservado em stdlib.str_replace_legacy().
	str_replace: function(_find_string,_new_string,_original_string){
		if('string'!=typeof(_new_string)) _new_string = stdlib.tostring(_new_string);
		if('string'!=typeof(_original_string)) _original_string = stdlib.tostring(_original_string);
		if('string'!=typeof(_find_string)) _find_string = stdlib.tostring(_find_string);

		// texto procurado vazio: nada a fazer (evita laco infinito)
		if(_find_string === '') return(_original_string);

		// split/join substitui TODAS as ocorrencias sem reprocessar o
		// resultado - impede laco infinito quando _new_string contem _find_string
		return(_original_string.split(_find_string).join(_new_string));
	},

	// versao original de str_replace() - ver BUG-01.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: TRAVA O NAVEGADOR (laco infinito) quando _find_string e' vazio
	// ou esta contido em _new_string.
	str_replace_legacy: function(_find_string,_new_string,_original_string){
		if('string'!=typeof(_new_string)) _new_string = stdlib.tostring(_new_string);
		if('string'!=typeof(_original_string)) _original_string = stdlib.tostring(_original_string);
		if('string'!=typeof(_find_string)) _find_string = stdlib.tostring(_find_string);

		while(_original_string.indexOf(_find_string)>-1){
			_original_string=_original_string.replace(_find_string,_new_string);
		}
		return(_original_string);
	},

 	ord: function(_input_chr){
		var _loc1=_input_chr+'';
		var _ret=_loc1.charCodeAt(0);
		if(0xD800<=_ret&&_ret<=0xDBFF){
			var _loc2 = _ret;
			if(_loc1.length === 1){
				return _ret;
			}
			var low = _loc1.charCodeAt(1);
			if(!low){}
			return((_loc2-0xD800)*0x400)+(low-0xDC00)+0x10000;
		}
		if(0xDC00<=_ret&&_ret<=0xDFFF)return _ret;
		return _ret;
	},

	basename: function (_input_str) {
		_input_str+='';
		return _input_str.split('/').reverse()[0];
	},


	// expressoes regulares
	//-------------------------------------------------------------------------------------------

	// [BUG-12] eregi() / ereg()
	// ANTES: eregi() rebaixava para minusculas os DOIS lados - texto e PADRAO.
	//        Rebaixar o texto e' inofensivo; rebaixar o padrao invertia o
	//        significado de todos os metacaracteres maiusculos:
	//          \D (nao-digito) virava \d, \W virava \w, \S virava \s, \B virava \b.
	//        Resultado silenciosamente invertido: eregi('\\D+','123') devolvia 1.
	//        Alem disso, um padrao malformado ('[') disparava SyntaxError e
	//        derrubava a pagina - os padroes podem vir de configuracao de widget
	//        ou de dados remotos.
	// AGORA: a flag 'i' do RegExp faz a comparacao sem diferenciar maiusculas SEM
	//        tocar no padrao nem no texto; try/catch devolve 0 para padrao
	//        invalido em vez de derrubar o widget (ereg tambem ganhou o catch).
	// Comportamento antigo preservado em eregi_legacy() / ereg_legacy().
	eregi: function(_ereg, _context_string){
		if(typeof(_context_string)=='string'){
			// flag 'i' faz a comparacao sem diferenciar maiusculas SEM alterar o
			// padrao: rebaixar o padrao invertia \D, \W, \S e \B
			try{
				var _loc1 = new RegExp(_ereg, 'i');
				if(_context_string.match(_loc1)) return(1);
			}catch(_e){ return(0); }	// padrao invalido nao derruba o widget
		}
		return(0);
	},

	ereg: function(_ereg,_context_string){
		if(typeof(_context_string)=='string'){
			try{
				var _loc1=new RegExp(_ereg);
				if(_context_string.match(_loc1))return(1);
			}catch(_e){ return(0); }
		}
		return(0);
	},

	// versoes originais de eregi() / ereg() - ver BUG-12.
	// Mantidas para redirecionamento em caso de regressao (validacoes que
	// tenham sido ajustadas empiricamente em cima do comportamento invertido).
	// ATENCAO: eregi_legacy inverte \D, \W, \S e \B; as duas disparam
	// SyntaxError com padrao malformado.
	eregi_legacy: function(_ereg, _context_string){
		if(typeof(_context_string)=='string'){
			_ereg = stdlib.strtolower(_ereg);
			_context_string = stdlib.strtolower(_context_string);
			var _loc1 = new RegExp(_ereg);
			if(_context_string.match(_loc1)) return(1);
		}
		return(0);
	},

	ereg_legacy: function(_ereg,_context_string){
		if(typeof(_context_string)=='string'){
			var _loc1=new RegExp(_ereg);
			if(_context_string.match(_loc1))return(1);
		}
		return(0);
	},



	// funcoes de array
	//-------------------------------------------------------------------------------------------

	keyexist: function(_list, _key_to_find){
		if(typeof(_list)=='object') for(var _fk in _list) if(_fk==_key_to_find) return true;
		return false;
	},

	// [BUG-07] isarray()
	// ANTES: fazia a=a.constructor.toString() sem verificacao previa e procurava
	//        a palavra "Array" no texto do construtor. Com null/undefined (ou um
	//        objeto de Object.create(null), sem constructor) disparava TypeError
	//        - justamente com os valores para os quais um teste de tipo e'
	//        chamado. O teste por texto ainda era caro e dependia do >0 por causa
	//        da ambiguidade do instr() (ver BUG-19).
	// AGORA: Array.isArray() nativo (ES5), imune a null, sem texto e valido
	//        entre iframes; fallback com Object.prototype.toString para
	//        navegadores anteriores. Arrays continuam true, objetos false.
	// Comportamento antigo preservado em stdlib.isarray_legacy().
	isarray: function(a){
		// Array.isArray e' nativo (ES5), imune a null/undefined e
		// funciona mesmo com arrays vindos de outro frame
		if(Array.isArray) return(Array.isArray(a) ? true : false);
		return(Object.prototype.toString.call(a)==='[object Array]' ? true : false);
	},

	// versao original de isarray() - ver BUG-07.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: dispara TypeError com null/undefined.
	isarray_legacy: function(a){
		a=a.constructor.toString();
		if(stdlib.instr(a,"Array")>0){
			return true;
		}else{
			return false;
		}
	},

	// Obter primeiro indice do array
	firstidx: function(_list){
		var _idx = false;
		if(typeof(_list)=='object') for(var _idx in _list) return _idx;
		return _idx;
	},

	// Obter primeiro valor do array
	firstvalue: function(_list){
		var _idx = false;
		if(typeof(_list)=='object') for(var _idx in _list) return _list[_idx];
		return _idx;
	},

	// [BUG-31] explode()
	// ANTES: quatro tipos de retorno diferentes - Array no caso normal, null
	//        (argumento faltando), false (separador vazio) e o objeto {0:''}
	//        (separador/lista objeto ou funcao, inclusive lista null, que tem
	//        typeof 'object'). O uso idiomatico quebrava em tres deles:
	//        for(i=0;i<r.length;i++) nao roda com {0:''} (nao tem length) e
	//        r[0].trim() dispara TypeError com null/false.
	// AGORA: SEMPRE devolve array; erro devolve array vazio. Assim length,
	//        join() e in_array() funcionam sem o chamador testar tipo.
	// ATENCAO ao migrar: [] e' truthy em JS, entao if(!r) deixa de detectar
	//        erro - o teste correto passa a ser if(!r.length).
	// Comportamento antigo preservado em stdlib.explode_legacy().
	explode: function(_separator,_object_list,_limit){
		// SEMPRE devolver array: os retornos antigos (null, false, {0:''})
		// quebravam o uso idiomatico for(i=0;i<r.length;i++) e r.join()
		if(arguments.length<2||typeof(arguments[0])=='undefined'||typeof(arguments[1])=='undefined') return([]);
		if(_separator===''||_separator===false||_separator===null) return([]);
		if(typeof(_separator)=='function'||typeof(_separator)=='object') return([]);
		if(typeof(_object_list)=='function'||typeof(_object_list)=='object') return([]);
		if(_separator===true) _separator='1';
		if(!_limit){
			return(_object_list.toString().split(_separator.toString()));
		}else{
			var _loc2=_object_list.toString().split(_separator.toString());
			var _loc3=_loc2.splice(0,_limit-1);
			var _loc4=_loc2.join(_separator.toString());
			_loc3.push(_loc4);
			return(_loc3);
		}
	},

	// versao original de explode() - ver BUG-31.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: devolve null, false ou {0:''} nos casos de erro.
	explode_legacy: function(_separator,_object_list,_limit){
		var _loc1={0:''};
		if(arguments.length<2||typeof(arguments[0])=='undefined'||typeof(arguments[1])=='undefined')return(null);
		if(_separator===''||_separator===false||_separator === null) return false;
		if(typeof(_separator)=='function'||typeof(_separator)=='object'||typeof(_object_list)=='function'||typeof(_object_list)=='object') return(_loc1);
		if(_separator===true) _separator='1';
		if(!_limit){
			return(_object_list.toString().split(_separator.toString()));
		}else{
			var _loc2=_object_list.toString().split(_separator.toString());
			var _loc3=_loc2.splice(0,_limit-1);
			var _loc4=_loc2.join(_separator.toString());
			_loc3.push(_loc4);
			return(_loc3);
		}
	},

	implode: function(_divisor,_list_to_implode){
		var _loc1='';
		var _ret='';
		var _glue='';
		if(arguments.length===1){
			_list_to_implode=_divisor;
			_divisor='';
		}
		if(typeof(_list_to_implode)==='object'){
			if(_list_to_implode instanceof Array){
				return _list_to_implode.join(_divisor);
			}else{
				for(_loc1 in _list_to_implode){
					_ret+=_glue+_list_to_implode[_loc1];
					_glue=_divisor;
				}
				return(_ret);
			}
		}else{
			return(_list_to_implode);
		}
	},

	in_array: function(_find_key, _list, _use_strict) {
		var _loc1 = '';
		var _strict = !!_use_strict;
		if(_strict){
			for(_loc1 in _list)if(_list[_loc1]===_find_key)return true;
		}else{
			for(_loc1 in _list)if(_list[_loc1]==_find_key)return true;
		}
		return false;
	},
	// retorna apenas valores do array em um novo array com chaves sequenciais
	array_values: function(_input_list){
		var _loc1 = {};
		var _loc2;
		var _count = 0;
		if(typeof(_input_list)=='object') for(_loc2 in _input_list) _loc1[_count++]=_input_list[_loc2];
		return(_loc1);
	},
	// retorna apenas chaves do array em um novo array com chaves sequenciais
	array_keys: function(_input_list){
		var _loc1 = {};
		var _loc2;
		var _count = 0;
		if(typeof(_input_list)=='object') for(_loc2 in _input_list) _loc1[_count++]=_loc2;
		return(_loc1);
	},
	// retorna valores do array em string
	array_implode: function(_input_list, _separator){
		var _loc1 = '';
		var _loc2;
		if(typeof(_separator)!='string') _separator=',';
		var _count = 0;
		if(typeof(_input_list)=='object') for(_loc2 in _input_list) _loc1+=(_count++?_separator:'')+_input_list[_loc2];
		return _loc1;
	},


// ordenacao de listas ----------------------------------------------------------------------------

	// [BUG-46] array_sort_keys()
	// ANTES: o RESULTADO ja estava correto, mas a ordenacao era feita por
	//        selecao com dois lacos aninhados - n^2/2 comparacoes. Com 5.000
	//        linhas sao ~12,5 milhoes de comparacoes e a interface trava
	//        visivelmente ao reordenar uma coluna de jtable/jgrid.
	//        Entrada nao-objeto ("abc") percorria os indices da string.
	// AGORA: Array.prototype.sort nativo (n*log(n)): ~60 mil comparacoes para
	//        os mesmos 5.000 itens. O comparador reproduz a semantica anterior
	//        (> e < diretos, sem coercao), o formato do retorno continua sendo
	//        o objeto {0:chave, 1:chave, ...} e entrada nao-objeto devolve {}.
	// Itens empatados podem trocar de posicao relativa entre si (o sort nativo
	// e' estavel desde o ES2019; a selecao por troca anterior nao era).
	// Comportamento antigo preservado em stdlib.array_sort_keys_legacy().
	array_sort_keys: function(_input_list, _order){
		var _count = 0;				// contador de elementos
		var _keys = [];				// chaves da lista original
		var _ret = {};				// retorno: posicao sequencial => chave original
		var _t;
		if('object'!=typeof(_input_list) || _input_list===null) return(_ret);
		for(_t in _input_list){
			_keys[_count++]=_t;
		}
		// forma de ordenacao
		_order = (typeof(_order)=='undefined'||_order?true:false);

		// sort nativo: n*log(n) contra o n^2 da selecao por troca anterior.
		// Em lista de 5000 itens sao ~60 mil comparacoes contra ~12,5 milhoes.
		_keys.sort(function(_ka, _kb){
			var _va = _input_list[_ka];
			var _vb = _input_list[_kb];
			if(_va === _vb) return 0;
			if(_order) return(_va > _vb ? 1 : -1);
			return(_va < _vb ? 1 : -1);
		});

		// devolver no mesmo formato de antes: objeto {0:chave, 1:chave, ...}
		for(_t = 0; _t < _count; _t++) _ret[_t] = _keys[_t];

		return(_ret);
	},

	// versao original de array_sort_keys() - ver BUG-46.
	// Mantida para redirecionamento em caso de regressao (ordem de itens
	// empatados). ATENCAO: ordenacao por selecao, O(n^2).
	array_sort_keys_legacy: function(_input_list, _order){
		var _count = 0;				// contador de elementos
		var _loc1;					// indice principal
		var _loc2;					// indice secundario
		var _ret = {};	// lista com indices da lista principal em ordem sequencial
		for(var _t in _input_list){
			_ret[_count++]=_t;
		}
		// forma de ordenacao
		_order = (typeof(_order)=='undefined'||_order?true:false);

		// loop principal, do primeiro ao penultimo
		for(_loc1 = 0; _loc1 < _count-1; _loc1++){
			var _min_vlu = _input_list[_ret[_loc1]];	// valor do inicio da lista a comparar com os demais
			var _found_prefered = -1;					// flag para determinar encontro de valor preferencial
			// loop interno, do proximo ao ultimo
			for(_loc2 = _loc1+1; _loc2 < _count; _loc2++){
				// obter valor respectivo
				/*
				_order
				
				true 		_min_vlu > _list[_ret[_loc2]]
				false		_min_vlu < _list[_ret[_loc2]]

				(_order && _min_vlu > _list[_ret[_loc2]]) || (!_order && _min_vlu < _list[_ret[_loc2]])
				
				*/
				if((_order && _min_vlu > _input_list[_ret[_loc2]]) || (!_order && _min_vlu < _input_list[_ret[_loc2]])){
					_found_prefered = _loc2;
					_min_vlu = _input_list[_ret[_loc2]];
				}
			}
			// trocar chaves do indice com outro elemento posterior
			if(_found_prefered >= 0){
				var _swap = _ret[_found_prefered];
				_ret[_found_prefered] = _ret[_loc1];
				_ret[_loc1] = _swap;
				//stdlib.logit("Tipo armazenado: "+typeof(_ret[_found_prefered])+"/"+typeof(_ret[_loc1]));
			}
		}
		// gerar lista ordenada
		//var _ordened = {}; for(var _n in _ret) _ordened[_n] = _list[_ret[_n]]; stdlib.logit(stdlib.debugobj(_ordened, ' / '));
		
		return(_ret);
	},
	


// funcoes de inteiros e numeros
	// [BUG-39] is_numeric()
	// ATENCAO: apesar do nome herdado do PHP, testa apenas "sequencia de digitos".
	// Nao aceita sinal, decimal nem notacao exponencial - use is_number() para isso.
	// NAO foi alterada de proposito: importxid() depende deste comportamento
	// restrito para decidir entre id numerico e id textual; ampliar o teste
	// mudaria o _nid de componentes existentes (um id de DOM "-5" ou "1.5"
	// deixaria de passar por str2number). A correcao e' ADITIVA: is_number().
	// Como nada mudou, nao existe is_numeric_legacy().
	is_numeric: function(_mixed_var){
		_mixed_var = stdlib.trim(_mixed_var);
		var _ret = stdlib.eregi('^[0-9]+$', _mixed_var);
		return(_ret);
	},

	// [BUG-39] teste numerico completo (funcao NOVA): aceita sinal, decimal e
	// notacao exponencial.
	//   is_number(-5) = 1   is_number("1.5") = 1   is_number("1e3") = 1
	//   is_number("") = 0   is_number("12a") = 0   is_number({}) = 0
	is_number: function(_mixed_var){
		if('number'==typeof(_mixed_var)) return(isFinite(_mixed_var)?1:0);
		if('string'!=typeof(_mixed_var)) return 0;
		_mixed_var = stdlib.trim(_mixed_var);
		if(_mixed_var==='') return 0;
		return(isFinite(Number(_mixed_var))?1:0);
	},

	// [BUG-13] is_float()
	// ANTES: o padrao era escrito como literal de string com '\.', e a barra
	//        invertida e' consumida pelo parser da string - o regex compilado
	//        virava ^[0-9]+.[0-9]+$, onde '.' e' "qualquer caractere".
	//        Resultado: is_float("12x34") e is_float("12 34") devolviam 1.
	// AGORA: '\\.' garante que o ponto chegue escapado ao RegExp; so digitos
	//        separados por ponto passam.
	// Escopo inalterado (decisao de projeto, nao defeito): continua rejeitando
	//        "-1.5", "1.5e3", ".5" e "1,5", e um inteiro NAO e' float.
	// Comportamento antigo preservado em stdlib.is_float_legacy().
	is_float: function(_mixed_var){
		_mixed_var = stdlib.trim(_mixed_var);
		// '\\.' e' obrigatorio: em literal de string, '\.' vira apenas '.' (= qualquer caractere)
		var _ret = stdlib.eregi('^[0-9]+\\.[0-9]+$', _mixed_var);
		return(_ret);
	},

	// versao original de is_float() - ver BUG-13.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: aceita qualquer caractere no lugar do ponto ("12x34" = 1).
	is_float_legacy: function(_mixed_var){
		_mixed_var = stdlib.trim_legacy(_mixed_var);
		var _ret = stdlib.eregi_legacy('^[0-9]+\.[0-9]+$', _mixed_var);
		return(_ret);
	},


	// ajustar valor informado ao intervalo entre valores admitido
	// exemplo:
	//  valor 99 interval 10 : retornar 100
	//  valor 94 interval 10 : retornar 90
	// [BUG-32] int_num_interval()
	// ANTES: o operador % preserva o sinal do dividendo (-99 % 10 = -9), entao
	//        para negativos "_input_number - _rest" truncava em direcao ao zero
	//        e a condicao de puxar para cima (resto >= meio intervalo) nunca era
	//        satisfeita: int_num_interval(-99,10) devolvia -90 em vez de -100.
	//        Intervalo 0 gerava NaN no resto e so "funcionava" por acidente;
	//        intervalo negativo era imprevisivel.
	// AGORA: o calculo e' feito sobre o modulo e o sinal e' reaplicado no fim -
	//        negativos arredondam com a mesma regra dos positivos. Intervalo
	//        negativo e' normalizado e <= 1 devolve a entrada (guarda explicita).
	// Faixas positivas nao mudam em nada.
	// Comportamento antigo preservado em stdlib.int_num_interval_legacy().
	int_num_interval: function(_input_number, _interval){

		// zero nao permite divisoes/resto
		_input_number = stdlib.toint(_input_number);
		if(!_input_number) return _input_number;

		// o intervalo precisa ser maior que 1 para gerar resto
		_interval = stdlib.toint(_interval);
		if(_interval < 0) _interval = -_interval;
		if(_interval <= 1) return _input_number;	// 0 gerava NaN no resto

		// trabalhar com o modulo: o operador % preserva o sinal do dividendo,
		// e -99 % 10 = -9 fazia o negativo arredondar sempre em direcao ao zero
		var _sig = (_input_number < 0 ? -1 : 1);
		_input_number = _input_number * _sig;

		// calcular metade do intervalo para puxar para cima ou para baixo
		var _half_interval = stdlib.toint(_interval / 2);
		var _rest = _input_number % _interval;
		var _round_value = _input_number;

		// Se deu resto, decidir para cima ou para baixo
		if(_rest){
			// valor arredondado para baixo
			_round_value = _input_number - _rest;
			// se o resto for igual ou maior que meio intervalo,
			// puxar valor para cima
			if(_rest >= _half_interval) _round_value = _input_number + (_interval - _rest);
		}
		// stdlib.logit("jslider_set("+_xid+") ADJ VALUE="+_input_number+" to "+_round_value);
		_input_number = _round_value * _sig;

		return _input_number;
	},

	// versao original de int_num_interval() - ver BUG-32.
	// Mantida para redirecionamento em caso de regressao (jslider).
	// ATENCAO: negativos arredondam sempre em direcao ao zero.
	int_num_interval_legacy: function(_input_number, _interval){

		// zero nao permite divisoes/resto
		_input_number = stdlib.toint_legacy(_input_number);
		if(!_input_number) return _input_number;

		// o intervalo precisa ser maior que 1 para gerar resto
		_interval = stdlib.toint_legacy(_interval);
		if(_interval==1) return _input_number;

		// calcular metade do intervalo para puxar para cima ou para baixo
		var _half_interval = stdlib.toint_legacy(_interval / 2);
		var _rest = _input_number % _interval;
		var _round_value = _input_number;

		// Se deu resto, decidir para cima ou para baixo
		if(_rest){
			// valor arredondado para baixo
			_round_value = _input_number - _rest;
			// se o resto for igual ou maior que meio intervalo,
			// puxar valor para cima
			if(_rest >= _half_interval) _round_value = _input_number + (_interval - _rest);
		}
		_input_number = _round_value;

		return _input_number;
	},


	/*
	converter para inteiro
		toint(200) = 200
		toint("122a") = 122
		toint(122.4) = 122
		toint(false) = 0
		toint(true) = 1
		toint({}) = 1
		toint(function(){}) = 1
		toint("oi") = 0
		var ax; stdlib.toint(ax) = 0
	*/
	// [BUG-14] toint()
	// ANTES: number e string caiam no mesmo parseInt(). parseInt opera sobre
	//        TEXTO: o JS converte o numero para string antes, e fora da faixa
	//        1e-7 ... 1e21 a conversao usa notacao exponencial, onde o parse
	//        para no 'e'. Resultado: toint(0.00000005) devolvia 5 (String ->
	//        "5e-8") e toint(1e21) devolvia 1 - erro de sete ordens de
	//        grandeza, sem excecao nem aviso, numa funcao usada para sanear
	//        medidas, posicoes e contadores.
	// AGORA: number e truncado direto (floor para positivo, ceil para negativo
	//        = truncamento em direcao ao zero, exatamente o que parseInt fazia:
	//        toint(-3.9) === -3). Nao uso Math.trunc (ES6) nem |0 (estoura
	//        acima de 2^31). Infinity/-Infinity devolvem 0 explicitamente.
	//        O ramo 'string' NAO mudou: toint("122a")=122, toint("oi")=0 -
	//        comportamento documentado no cabecalho acima.
	// Comportamento antigo preservado em stdlib.toint_legacy().
	toint: function(_mixed_var){
		var _n = 0;
		switch(typeof(_mixed_var)){
			case 'number':
				// NAO usar parseInt em number: o JS converte para texto antes e
				// valores em notacao exponencial ("5e-8", "1e+21") sao truncados
				// no 'e', devolvendo 5 e 1 respectivamente
				if(!isFinite(_mixed_var)) return 0;
				_n = (_mixed_var < 0 ? Math.ceil(_mixed_var) : Math.floor(_mixed_var));
				break;
			case 'string':
				_n = parseInt(_mixed_var, 10);
				break;
			case 'boolean':
				_n = (_mixed_var?1:0);
				break;
			case 'object':
			case 'function':
				_n = 1;
				break;
		}
		if(isNaN(_n)) _n = 0;
		return(_n);
	},

	// versao original de toint() - ver BUG-14.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: toint_legacy(0.00000005) = 5 e toint_legacy(1e21) = 1.
	toint_legacy: function(_mixed_var){
		var _n = 0;
		switch(typeof(_mixed_var)){
			case 'number':
			case 'string':
				_n = parseInt(_mixed_var, 10);
				break;
			case 'boolean':
				_n = (_mixed_var?1:0);
				break;
			case 'object':
			case 'function':
				_n = 1;
				break;
		}
		if(isNaN(_n)) _n = 0;
		return(_n);
	},
	/*
	receber um valor e garantir seu formato sanatizado para float
		tofloat(200)
		tofloat("122a")
		tofloat(122.4)
		tofloat(false)
		tofloat(true)
		tofloat({})
		tofloat(function(){})
		tofloat("oi")
		var ax; stdlib.tofloat(ax)

	*/
	tofloat: function(_mixed_var){
		var _ret = 0.0;
		switch(typeof(_mixed_var)){
			case 'number':
			case 'string':
				_ret = parseFloat(_mixed_var);
				break;
			case 'boolean':
				_ret = (_mixed_var?1.0:0.0);
				break;
			case 'object':
			case 'function':
				_ret = 1.0;
				break;
		}
		if(isNaN(_ret)) _ret = 0.0;
		return(_ret);
	},

	/*
	garantir conversao para boleano
		1 = true
		"1" = true
		"false" = false
		"true" = true
		"oi" = true
		"" = false
		{} = true
		function(){} = true
		0 = false
		1 = true
		200 = true
	*/
	// [BUG-15] tobool()
	// ANTES: 1) o ramo 'string' so tratava '' e 'false', entao "0" - que chega
	//           o tempo todo de atributo HTML, de <input>, de JSON textual e de
	//           resposta PHP - virava true, invertendo a flag;
	//        2) null tem typeof 'object' e caia no ramo que devolvia true
	//           incondicionalmente: {"ativo": null} virava "ligado".
	// AGORA: "0", "false", "off" e "no" (sem diferenciar maiusculas) sao false;
	//        null e' false. Os demais casos documentados acima nao mudam.
	// ATENCAO: e' mudanca real de comportamento, e tobool() e' chamado
	//        indiretamente por objjoin() para TODA flag booleana de
	//        configuracao de widget - testar jstab, jtable, uform e wide.
	// Comportamento antigo preservado em stdlib.tobool_legacy().
	tobool: function(_mixed_var){
		var _ret = false;
		switch(typeof(_mixed_var)){
			case 'number':
				_ret = (!isNaN(_mixed_var) && _mixed_var?true:false);
				break;
			case 'string':
				// "0", "off" e "no" chegam de atributo HTML/JSON representando desligado
				_ret = (_mixed_var == '' || _mixed_var == '0' ||
				        stdlib.strtolower(_mixed_var) == 'false' ||
				        stdlib.strtolower(_mixed_var) == 'off' ||
				        stdlib.strtolower(_mixed_var) == 'no' ? false : true);
				break;
			case 'boolean':
				_ret = (_mixed_var);
				break;
			case 'object':
			case 'function':
				// null tem typeof 'object' mas representa ausencia de valor
				_ret = (_mixed_var===null ? false : true);
				break;
		}
		return(_ret);
	},

	// versao original de tobool() - ver BUG-15.
	// Mantida para redirecionamento em caso de regressao (e usada pelo
	// objjoin_legacy). ATENCAO: tobool_legacy(null) e tobool_legacy("0")
	// devolvem true.
	tobool_legacy: function(_mixed_var){
		var _ret = false;
		switch(typeof(_mixed_var)){
			case 'number':
				_ret = (!isNaN(_mixed_var) && _mixed_var?true:false);
				break;
			case 'string':
				_ret = (_mixed_var == '' || _mixed_var == 'false' ? false : true);
				break;
			case 'boolean':
				_ret = (_mixed_var);
				break;
			case 'object':
			case 'function':
				_ret = true;
				break;
		}
		return(_ret);
	},

	/*
	randomizar numero numa faixa definida
	*/
	// [BUG-30] rrandom()
	// ANTES: com o terceiro parametro a funcao devolvia STRING (toFixed devolve
	//        string por definicao) - "5.37" + 1 concatenava em vez de somar e as
	//        comparacoes viravam alfabeticas. Alem disso: faixa invertida
	//        (min > max) produzia valores fora do intervalo; parametros em texto
	//        concatenavam ("1" + Math.random()*9); e casas fora de 0-100
	//        disparavam RangeError.
	// AGORA: devolve sempre number; min/max passam por tofloat e sao trocados se
	//        vierem invertidos; o numero de casas e' limitado a 0-20.
	// ATENCAO: parseFloat("5.10") e' 5.1 - se o numero de casas EXIBIDO importar,
	//        formate na hora de exibir com stdlib.to_fixed().
	// Comportamento antigo preservado em stdlib.rrandom_legacy().
	rrandom: function(min_value,max_value,float_value){
		// garantir numeros: com string, min_value + ... concatena
		min_value = stdlib.tofloat(min_value);
		max_value = stdlib.tofloat(max_value);
		// aceitar faixa invertida
		if(min_value > max_value){ var _t=min_value; min_value=max_value; max_value=_t; }

		var _n_random=min_value+(Math.random()*(max_value-min_value));
		if('undefined'==typeof(float_value)) return(Math.round(_n_random));

		// toFixed devolve STRING: converter de volta para numero
		var _dec = stdlib.toint(float_value);
		if(_dec < 0) _dec = 0; if(_dec > 20) _dec = 20;
		return(parseFloat(_n_random.toFixed(_dec)));
	},

	// versao original de rrandom() - ver BUG-30.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: devolve string quando o numero de casas e' informado.
	rrandom_legacy: function(min_value,max_value,float_value){
		var _n_random=min_value+(Math.random()*(max_value-min_value));
		return (typeof float_value=='undefined' ? Math.round(_n_random) : _n_random.toFixed(float_value));
	},
	
	
	// calcular modulos
	mod: function(dividendo,divisor) {
		return Math.round(dividendo - (Math.floor(dividendo/divisor)*divisor));
	},
	// converter decimal para hexadecimal
	dec2hex: function(_dec){
		_dec = stdlib.toint(_dec);
		return(_dec.toString(16));
	},
	// converter hexadecimal para decimal
	hex2dec: function(_hex){
		return(stdlib.toint(parseInt(_hex, 16)));
	},

	// retornar menor valor, 2 argumentos
	min: function(_num_a, _num_b){
		return _num_a <= _num_b ? _num_a : _num_b;
	},
	// retornar maior valor, 2 argumentos
	max: function(_num_a, _num_b){
		return _num_a >= _num_b ? _num_a : _num_b;
	},

	// [BUG-25] min_list() / max_list()
	// ANTES: 1) o tipo do retorno mudava conforme a entrada - number para lista
	//           com itens, boolean (false) para lista vazia ou null, number (0)
	//           para entrada que nao fosse lista. "false < 10" e' verdadeiro,
	//           entao lista vazia era lida como "valor 0";
	//        2) o sentinela "ainda nao tenho valor" era o proprio false: se a
	//           lista contivesse false (JSON com campo booleano), o sentinela
	//           era reativado no meio do percurso e os valores ja avaliados
	//           eram esquecidos;
	//        3) a comparacao era feita nos valores originais - com numeros em
	//           texto (o normal vindo de JSON) min_list(["10","9"]) devolvia
	//           "10", resultado ALFABETICO.
	// AGORA: 1) devolve sempre number; lista vazia, null ou entrada invalida
	//           devolvem 0;
	//        2) sentinela proprio (_has), independente do conteudo da lista;
	//        3) comparacao numerica via tofloat().
	// ATENCAO: quem detectava lista vazia com "=== false" precisa mudar o teste.
	// Comportamento antigo preservado em min_list_legacy()/max_list_legacy().
	min_list: function(_num_list) {
		var _ret = 0;
		var _has = 0;	// sentinela proprio: false pode ser um valor da lista
		var idx;
		if('object'!=typeof(_num_list) || _num_list===null) return 0;
		for(idx in _num_list){
			// comparar como numero: "10" < "9" e' verdadeiro em texto
			var _vle = stdlib.tofloat(_num_list[idx]);
			if(!_has || _vle < _ret){ _ret = _vle; _has = 1; }
		}
		return _ret;	// lista vazia => 0
	},
	// retornar maior valor, array de numeros
	max_list: function(_num_list) {
		var _ret = 0;
		var _has = 0;
		var idx;
		if('object'!=typeof(_num_list) || _num_list===null) return 0;
		for(idx in _num_list){
			var _vle = stdlib.tofloat(_num_list[idx]);
			if(!_has || _vle > _ret){ _ret = _vle; _has = 1; }
		}
		return _ret;	// lista vazia => 0
	},

	// versoes originais de min_list()/max_list() - ver BUG-25.
	// Mantidas para redirecionamento em caso de regressao (codigo que espere o
	// retorno false para lista vazia, ou o valor original em texto).
	min_list_legacy: function(_num_list) {
		var _ret = 0;
		if(typeof(_num_list)=='object'){
			var idx;
			_ret = false;
			for(idx in _num_list){
				var _vle = _num_list[idx];
				if(_ret === false || _vle < _ret) _ret = _vle;
			}
		}
		return _ret;
	},
	max_list_legacy: function(_num_list) {
		var _ret = 0;
		if(typeof(_num_list)=='object'){
			var idx;
			_ret = false;
			for(idx in _num_list){
				var _vle = _num_list[idx];
				if(_ret === false || _vle > _ret) _ret = _vle;
			}
		}
		return _ret;
	},

	// formatar numero de bytes em html colorindo grandezas
	//
	// [BUG-38] int_sep_color()
	// ANTES: _bytes.toString() direto - null/undefined (exatamente o que chega
	//        quando o contador ainda nao existe no servidor) disparavam
	//        TypeError no meio da montagem do HTML e derrubavam a linha inteira
	//        da tabela. Numeros decimais tambem saiam sem sentido: o separador
	//        decimal entrava na contagem de 3 em 3 e 12.5 virava "1.2.5".
	// AGORA: a entrada passa por toint(), coerente com o nome da funcao
	//        (int_): null vira 0 e decimal e' truncado.
	// A montagem dos grupos e o rodizio de cores ja estavam corretos.
	// Comportamento antigo preservado em stdlib.int_sep_color_legacy().
	int_sep_color: function(_bytes){
		//var _colors = {0:'#0a0', 1:'#00a', 2:'#a0a', 3:'#f00', 4:'#000', 5:'#a09', 6:'#cf3', 7: '#ccc'};
		var _colors = {
			0: '#ccc',
			1: '#cf3',
			2: '#a09',
			3: '#000',
			4: '#f00',
			5: '#a0a',
			6: '#00a',
			7: '#0a0'
		};
		var _maxcolor = 7;
		// null/undefined derrubavam a montagem do HTML; decimais viravam
		// "1.2.5" porque o separador entrava na contagem de 3 em 3.
		// null/undefined viram 0 antes do toint(), que devolveria 1 para objeto
		if(_bytes===null || 'undefined'==typeof(_bytes)) _bytes = 0;
		var _x = stdlib.toint(_bytes).toString();
		var _len = _x.length;
		var _items = {};
		var _k = 0;  // indice
		var _j = 0;  // bytes por parte
		var _p = ''; // bytes das partes
		for(var _i = _len; _i > 0; _i--){
			var _n = _x.substr(_i-1, 1);
			_j++;
			if(_j==3){
				// acumulou 3 casas
				_items[_k++] = _n + _p;
				_j=0;
				_p = '';
			}else{
				_p = _n + _p;
			}
		}
		if(_p!='') _items[_k++] = _p;
		if(!_k) _items[_k++] = _x;
		// converter para html
		var _html = '';
		_j = (_maxcolor - _k) + 1;
		if(_j < 0 || _j > _maxcolor) _j = _maxcolor;
		//_j = 0;
		for(var _i = _k; _i > 0; _i--){
			_html += '<span style="color: '+_colors[_j++]+'">'+_items[_i-1]+'</span>'+(_i>1?'.':'');
			if(_j>_maxcolor) _j = 0;
			//if(_j>_maxcolor) _j = 0;
		}
		return _html;
	},

	// versao original de int_sep_color() - ver BUG-38.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: dispara TypeError com null/undefined.
	int_sep_color_legacy: function(_bytes){
		var _colors = {
			0: '#ccc',
			1: '#cf3',
			2: '#a09',
			3: '#000',
			4: '#f00',
			5: '#a0a',
			6: '#00a',
			7: '#0a0'
		};
		var _maxcolor = 7;
		var _x = _bytes.toString();
		var _len = _x.length;
		var _items = {};
		var _k = 0;  // indice
		var _j = 0;  // bytes por parte
		var _p = ''; // bytes das partes
		for(var _i = _len; _i > 0; _i--){
			var _n = _x.substr(_i-1, 1);
			_j++;
			if(_j==3){
				// acumulou 3 casas
				_items[_k++] = _n + _p;
				_j=0;
				_p = '';
			}else{
				_p = _n + _p;
			}
		}
		if(_p!='') _items[_k++] = _p;
		if(!_k) _items[_k++] = _x;
		// converter para html
		var _html = '';
		_j = (_maxcolor - _k) + 1;
		if(_j < 0 || _j > _maxcolor) _j = _maxcolor;
		for(var _i = _k; _i > 0; _i--){
			_html += '<span style="color: '+_colors[_j++]+'">'+_items[_i-1]+'</span>'+(_i>1?'.':'');
			if(_j>_maxcolor) _j = 0;
		}
		return _html;
	},

	int_sep: function(_bytes){
		return stdlib.number_format(_bytes, 0, '.', '.')
	},
	to_fixed: function(_num, _decsize){
		var _n = parseFloat(_num).toFixed(_decsize);
		return _n;
	},
	number_format: function (number, decimals, dec_point, thousands_sep) {
		number = (number + '').replace(/[^0-9+\-Ee.]/g, '');
		var n = !isFinite(+number) ? 0 : +number,
			prec = !isFinite(+decimals) ? 0 : Math.abs(decimals),
			sep = (typeof thousands_sep === 'undefined') ? ',' : thousands_sep,
			dec = (typeof dec_point === 'undefined') ? '.' : dec_point,
			s = '',
			toFixedFix = function (n, prec) {
				var k = Math.pow(10, prec);
				return '' + Math.round(n * k) / k;
			};
		s = (prec ? toFixedFix(n, prec) : '' + Math.round(n)).split('.');
		if (s[0].length > 3) {
			s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep);
		}
		if ((s[1] || '').length < prec) {
			s[1] = s[1] || '';
			s[1] += new Array(prec - s[1].length + 1).join('0');
		}
		return s.join(dec);
	},

	// [BUG-16] number_abrev()
	// ANTES: 1) os separadores eram entregues TROCADOS para number_format(),
	//           cuja assinatura e' (number, decimals, dec_point, thousands_sep):
	//           o separador de milhar ia como decimal e vice-versa. Com os
	//           valores padrao a troca se anulava (por isso ninguem percebeu),
	//           mas quem passava os separadores recebia o formato invertido;
	//        2) o laco usava "> 1000", entao 1000 nao abreviava ("1.000,00" em
	//           vez de "1,00K");
	//        3) numeros negativos nunca abreviavam (-1500000 > 1000 e' falso).
	// AGORA: 1) defaults trocados (pt-BR: milhar '.', decimal ',') E ordem dos
	//           argumentos corrigida - a saida com parametros padrao continua
	//           byte a byte identica, e agora os parametros fazem o que o nome
	//           promete;
	//        2) ">= 1000";
	//        3) o calculo e' feito sobre o modulo, com o sinal reaplicado.
	//        Limite _elev < 8 impede passar do ultimo sufixo disponivel ('Y').
	// Comportamento antigo preservado em stdlib.number_abrev_legacy().
	number_abrev: function(_input_number, _milhar_div, _decimal_div, _dec_numbers){
		// padrao pt-BR: milhar '.', decimal ','
		// (a saida final continua identica a atual - antes os valores eram
		//  trocados na chamada a number_format, o que anulava a inversao)
		if('undefined'==typeof(_milhar_div)) _milhar_div = '.';
		if('undefined'==typeof(_decimal_div)) _decimal_div = ',';
		if('undefined'==typeof(_dec_numbers)) _dec_numbers = 2;
	
		// lista de abreviacao de grandezeas
		var _slist = {
			0: '',
			1: 'K',	// kilo
			2: 'M', // mega
			3: 'G', // giga
			4: 'T', // tera
			5: 'P', // peta
			6: 'E', // exa
			7: 'Z', // zetta
			8: 'Y', // yotta
		};
	
		// descobrir grandeza do numero
		var _elev = 0;
		var _n = stdlib.tofloat(_input_number);
		// trabalhar com o modulo: numero negativo nunca entrava no laco
		var _sig = (_n < 0 ? -1 : 1);
		_n = _n * _sig;
		// >= : 1000 deve virar "1K", nao "1.000"
		// _elev < 8 : nao passar do ultimo sufixo disponivel ('Y')
		while(_n >= 1000 && _elev < 8){ _elev++; _n /= 1000; }
		_n = _n * _sig;
		var _sufix = ('undefined'!==typeof(_slist[_elev]) ? _slist[_elev] : '');
		// number_format(numero, decimais, separador_decimal, separador_milhar)
		var _r = stdlib.number_format(_n, _dec_numbers, _decimal_div, _milhar_div) + _sufix;
		return(_r);
	},

	// versao original de number_abrev() - ver BUG-16.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: separadores invertidos, 1000 nao abrevia e negativo nunca abrevia.
	number_abrev_legacy: function(_input_number, _milhar_div, _decimal_div, _dec_numbers){
		if('undefined'==typeof(_milhar_div)) _milhar_div = ',';
		if('undefined'==typeof(_decimal_div)) _decimal_div = '.';
		if('undefined'==typeof(_dec_numbers)) _dec_numbers = 2;

		// lista de abreviacao de grandezeas
		var _slist = {
			0: '',
			1: 'K',	// kilo
			2: 'M', // mega
			3: 'G', // giga
			4: 'T', // tera
			5: 'P', // peta
			6: 'E', // exa
			7: 'Z', // zetta
			8: 'Y', // yotta
		};

		// descobrir grandeza do numero
		var _elev = 0;
		var _n = _input_number;
		while(_n > 1000){ _elev++; _n /= 1000; }
		var _sufix = ('undefined'!==typeof(_slist[_elev]) ? _slist[_elev] : '');
		var _r = stdlib.number_format(_n, _dec_numbers, _milhar_div, _decimal_div) + _sufix;
		return(_r);
	},

	// [BUG-17] size_format()
	// ANTES: mesma inversao do BUG-16 - os separadores eram passados trocados
	//        para number_format(number, decimals, dec_point, thousands_sep).
	//        Com os defaults a dupla inversao se cancelava e saia pt-BR, mas
	//        size_format(1536,'.',',') devolvia "1.500 K", que um usuario
	//        brasileiro le como "mil e quinhentos K".
	// AGORA: defaults trocados (pt-BR: milhar '.', decimal ',') e ordem dos
	//        argumentos corrigida - saida com parametros padrao identica a
	//        anterior, e os parametros passam a valer o que o nome diz.
	// Nao corrigido (decisao de layout/produto, nao defeito): tamanho negativo
	//        cai no primeiro ramo e sai em bytes crus; as 3 casas decimais sao
	//        fixas; o sufixo nao leva o 'B' de bytes.
	// Comportamento antigo preservado em stdlib.size_format_legacy().
	size_format: function(_input_size, _milhar_div, _decimal_div){
		// padrao pt-BR: milhar '.', decimal ','
		// (saida identica a anterior - antes os dois eram trocados na chamada abaixo)
		if('undefined'==typeof(_milhar_div)) _milhar_div = '.';
		if('undefined'==typeof(_decimal_div)) _decimal_div = ',';

		var _loc1 = _input_size;
		if(typeof(_input_size)!='number') _loc1 = stdlib.toint(_input_size);
		var _loc2 = false;
		var _sufix = '';
		// bytes
		if(_loc1<1024){	// menor que 1k ? byte
			// bytes
			_loc2 = _loc1;

		}else if(_loc1 < 1024 * 1024){ // menor que 1 mega? kbyte
			// kbytes
			_loc2 = _loc1 / 1024;
			_sufix = 'K';

		}else if(_loc1 < 1024 * 1024 * 1024){ // menor que 1 giga? mega
			// megabytes
			_loc2 = _loc1 / (1024 * 1024);
			_sufix = 'M';

		}else if(_loc1 < 1024 * 1024 * 1024 * 1024){ // menor que 1 tera? giga
			// gigabytes
			_loc2 = _loc1 / (1024 * 1024 * 1024);
			_sufix = 'G';

		}else if(_loc1 < 1024 * 1024 * 1024 * 1024 * 1024){ // menor que 1 peta? tera
			// terabytes
			_loc2 = _loc1 / (1024 * 1024 * 1024 * 1024);
			_sufix = 'T';

		}else if(_loc1 < 1024 * 1024 * 1024 * 1024 * 1024 * 1024){ // menor que 1 exabyte? peta
			// petabytes
			_loc2 = _loc1 / (1024 * 1024 * 1024 * 1024 * 1024);
			_sufix = 'P';

		}else if(_loc1 < 1024 * 1024 * 1024 * 1024 * 1024 * 1024 * 1024){ // menor que 1 zettabyte? exabyte
			// petabytes
			_loc2 = _loc1 / (1024 * 1024 * 1024 * 1024 * 1024 * 1024);
			_sufix = 'E';

		}else if(_loc1 < 1024 * 1024 * 1024 * 1024 * 1024 * 1024 * 1024 * 1024){ // menor que 1 yottabyte? zettabyte
			// zettabyte
			_loc2 = _loc1 / (1024 * 1024 * 1024 * 1024 * 1024 * 1024 * 1024);
			_sufix = 'Z';

		}else{
			// yottabyte
			_loc2 = _loc1 / (1024 * 1024 * 1024 * 1024 * 1024 * 1024 * 1024 * 1024);
			_sufix = 'Y';
		
		}
		var _f = stdlib.tostring(stdlib.tofloat(_loc2));
		var _d = stdlib.tostring(stdlib.toint(_loc2));
		if(_f==_d){
			_loc2 = _d;
			return(stdlib.trim(_loc2+' '+_sufix));
		}
		// number_format(numero, decimais, separador_decimal, separador_milhar)
		_loc2 = stdlib.number_format(_loc2, 3, _decimal_div, _milhar_div);
		return(stdlib.trim(_loc2+' '+_sufix));
	},

	// versao original de size_format() - ver BUG-17.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: separador de milhar e decimal invertidos quando informados.
	size_format_legacy: function(_input_size, _milhar_div, _decimal_div){
		if('undefined'==typeof(_milhar_div)) _milhar_div = ',';
		if('undefined'==typeof(_decimal_div)) _decimal_div = '.';

		var _loc1 = _input_size;
		if(typeof(_input_size)!='number') _loc1 = stdlib.toint_legacy(_input_size);
		var _loc2 = false;
		var _sufix = '';
		var _kb = 1024;
		if(_loc1 < _kb){					// menor que 1k ? byte
			_loc2 = _loc1;
		}else if(_loc1 < _kb*_kb){			// menor que 1 mega? kbyte
			_loc2 = _loc1 / _kb;			_sufix = 'K';
		}else if(_loc1 < _kb*_kb*_kb){			// menor que 1 giga? mega
			_loc2 = _loc1 / (_kb*_kb);		_sufix = 'M';
		}else if(_loc1 < _kb*_kb*_kb*_kb){		// menor que 1 tera? giga
			_loc2 = _loc1 / (_kb*_kb*_kb);		_sufix = 'G';
		}else if(_loc1 < _kb*_kb*_kb*_kb*_kb){		// menor que 1 peta? tera
			_loc2 = _loc1 / (_kb*_kb*_kb*_kb);	_sufix = 'T';
		}else if(_loc1 < _kb*_kb*_kb*_kb*_kb*_kb){	// menor que 1 exabyte? peta
			_loc2 = _loc1 / (_kb*_kb*_kb*_kb*_kb);	_sufix = 'P';
		}else if(_loc1 < _kb*_kb*_kb*_kb*_kb*_kb*_kb){	// menor que 1 zettabyte? exabyte
			_loc2 = _loc1 / (_kb*_kb*_kb*_kb*_kb*_kb); _sufix = 'E';
		}else if(_loc1 < _kb*_kb*_kb*_kb*_kb*_kb*_kb*_kb){ // menor que 1 yottabyte? zettabyte
			_loc2 = _loc1 / (_kb*_kb*_kb*_kb*_kb*_kb*_kb); _sufix = 'Z';
		}else{
			_loc2 = _loc1 / (_kb*_kb*_kb*_kb*_kb*_kb*_kb*_kb); _sufix = 'Y';
		}
		var _f = stdlib.tostring(stdlib.tofloat(_loc2));
		var _d = stdlib.tostring(stdlib.toint_legacy(_loc2));
		if(_f==_d){
			_loc2 = _d;
			return(stdlib.trim_legacy(_loc2+' '+_sufix));
		}
		_loc2 = stdlib.number_format(_loc2, 3, _milhar_div, _decimal_div);
		return(stdlib.trim_legacy(_loc2+' '+_sufix));
	},


	// Formatar fluxo e bits
	//
	// [BUG-11] size_format_bits() - correcao cosmetica
	// ANTES: a maior grandeza saia como 'TBit', com B maiusculo, enquanto as
	//        demais eram 'Gbit', 'Mbit', 'Kbit'.
	// AGORA: 'Tbit', coerente com as outras.
	// Comportamento antigo preservado em stdlib.size_format_bits_legacy().
	size_format_bits: function(_octets){
		var _txt = '';
		var _fmt_octets = _octets;
		var _greatness = '';
		var _kb   = 1024;
		var _mb   = _kb * _kb;
		var _gb   = _mb * _kb;
		var _tb   = _gb * _kb;
		if(_octets >= _tb) {
			_fmt_octets /= _tb; _greatness  = 'Tbit';
		} else if(_octets >= _gb) {
			_fmt_octets /= _gb; _greatness  = 'Gbit';
		} else if(_octets >= _mb) {
			_fmt_octets /= _mb; _greatness  = 'Mbit';
		} else if(_octets >= _kb) {
			_fmt_octets /= _kb; _greatness  = 'Kbit';
		} else {
			_greatness  = 'bit';
		}
		_fmt_octets = Math.round(_fmt_octets*100)/100;
		_txt = _fmt_octets + ' ' + _greatness;
		return _txt;
	},

	// versao original de size_format_bits() - ver BUG-11.
	// Mantida para redirecionamento em caso de regressao (telas que comparem o
	// texto). ATENCAO: devolve 'TBit' no lugar de 'Tbit'.
	size_format_bits_legacy: function(_octets){
		var _txt = '';
		var _fmt_octets = _octets;
		var _greatness = '';
		var _kb   = 1024;
		var _mb   = _kb * _kb;
		var _gb   = _mb * _kb;
		var _tb   = _gb * _kb;
		if(_octets >= _tb) {
			_fmt_octets /= _tb; _greatness  = 'TBit';
		} else if(_octets >= _gb) {
			_fmt_octets /= _gb; _greatness  = 'Gbit';
		} else if(_octets >= _mb) {
			_fmt_octets /= _mb; _greatness  = 'Mbit';
		} else if(_octets >= _kb) {
			_fmt_octets /= _kb; _greatness  = 'Kbit';
		} else {
			_greatness  = 'bit';
		}
		_fmt_octets = Math.round(_fmt_octets*100)/100;
		_txt = _fmt_octets + ' ' + _greatness;
		return _txt;
	},

	// formatar fluxo de bytes
	//
	// [BUG-11] size_format_bytes()
	// ANTES: no ramo "menor que 1 KB" a atribuicao era feita na variavel errada
	//        (_octets = 'B' em vez de _greatness = 'B'). _greatness ficava vazio
	//        e a unidade sumia: size_format_bytes(512) devolvia "512" e
	//        size_format_bytes(0) devolvia "". O numero sobrevivia porque
	//        _fmt_octets ja havia sido copiado antes - por isso o defeito
	//        parecia so "falta de unidade". A funcao irma size_format_bits()
	//        faz certo (_greatness = 'bit').
	// AGORA: _greatness = 'B'.
	// Nao alterado de proposito: o espaco entre numero e unidade continua
	//        ausente aqui (size_format_bits usa espaco) - uniformizar mudaria
	//        TODA a saida da funcao, e' decisao de layout.
	// Comportamento antigo preservado em stdlib.size_format_bytes_legacy().
	size_format_bytes: function(_octets){
		var _txt = '';
		var _fmt_octets = _octets;
		var _greatness = '';
		var _kb   = 1024;
		var _mb   = _kb * _kb;
		var _gb   = _mb * _kb;
		var _tb   = _gb * _kb;
		if(_octets >= _tb) {
			_fmt_octets /= _tb; _greatness  = 'TB';
		} else if(_octets >= _gb) {
			_fmt_octets /= _gb; _greatness  = 'GB';
		} else if(_octets >= _mb) {
			_fmt_octets /= _mb; _greatness  = 'MB';
		} else if(_octets >= _kb) {
			_fmt_octets /= _kb; _greatness  = 'KB';
		} else {
			_greatness  = 'B';
		}
		_fmt_octets = Math.round(_fmt_octets*100)/100;
		_txt = _fmt_octets + _greatness;
		return _txt;
	},

	// versao original de size_format_bytes() - ver BUG-11.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: valores abaixo de 1 KB saem sem a unidade "B".
	size_format_bytes_legacy: function(_octets){
		var _txt = '';
		var _fmt_octets = _octets;
		var _greatness = '';
		var _kb   = 1024;
		var _mb   = _kb * _kb;
		var _gb   = _mb * _kb;
		var _tb   = _gb * _kb;
		if(_octets >= _tb) {
			_fmt_octets /= _tb; _greatness  = 'TB';
		} else if(_octets >= _gb) {
			_fmt_octets /= _gb; _greatness  = 'GB';
		} else if(_octets >= _mb) {
			_fmt_octets /= _mb; _greatness  = 'MB';
		} else if(_octets >= _kb) {
			_fmt_octets /= _kb; _greatness  = 'KB';
		} else {
			_octets  = 'B';
		}
		_fmt_octets = Math.round(_fmt_octets*100)/100;
		_txt = _fmt_octets + _greatness;
		return _txt;
	},

// funcoes boleanas
	xor: function(a,b){
		if(a&&!b)return true;
		if(!a&&b)return true;
		return false;
	},

// teste de comparacao segura mesmo com formatos diferentes
	test: function(a,b){return typeof(a)==typeof(b) ? a==b : stdlib.tostring(a)==stdlib.tostring(b);},
	

// funcoes de data/hora
	// [BUG-29] time()
	// ANTES: Math.round arredondava para o inteiro mais proximo, entao durante
	//        a segunda metade de cada segundo (.500 a .999) a funcao devolvia o
	//        segundo SEGUINTE - em ~50% das chamadas o "agora" ainda nao tinha
	//        acontecido. Isso produzia intervalos decorridos negativos e
	//        divergia do time() do PHP, que trunca (comparacao de token, cache
	//        e ordenacao de eventos entre navegador e servidor).
	// AGORA: Math.floor - nunca devolve timestamp no futuro e casa com o PHP.
	// Comportamento antigo preservado em stdlib.time_legacy().
	time: function(){
		// floor e nao round: com round, metade das chamadas devolve o segundo
		// SEGUINTE (timestamp no futuro) e diverge do time() do PHP, que trunca
		return(Math.floor(new Date().getTime()/1000));
	},

	// versao original de time() - ver BUG-29.
	// Mantida para redirecionamento em caso de regressao (codigo calibrado com
	// margem compensando o arredondamento).
	time_legacy: function(){
		return(Math.round(new Date().getTime()/1000));
	},
// timestamp em milisegundos
	mtime: function(){
		return(new Date().getTime());
	},
	// funcao antiga, abandonar uso:
	utime: function(){
		return(new Date().getTime());
	},

	// preparar valor em segundos (float ou int) em milisegundos para funcoes setTimeout e setInterval
	sec2ms: function(_input_time){
		var _mt = stdlib.tofloat(_input_time);
		return(_mt>0 ? (_mt * 1000) : 0 );
	},

// calculo rapido de porcentagem
	// parametros: numero, porcentagem e flag para float
	// [BUG-10] perc()
	// ANTES: erro de copiar-e-colar na conversao de _percent - o ramo nao-float
	//        convertia _number no lugar de _percent:
	//          perc("200","50") virava (200/100)*200 = 400 em vez de 100.
	//        So aparecia quando a porcentagem chegava como texto (atributo HTML,
	//        getvalue(), JSON) sem o terceiro parametro; o ramo float estava
	//        correto, o que mascarava o defeito.
	// AGORA: converte _percent, como a linha sempre pretendeu.
	// Comportamento antigo preservado em stdlib.perc_legacy().
	perc: function(_number, _percent, _to_float){
		var _ret = 0;
		_to_float = (_to_float ? true : false);
		if('number' != typeof(_number)) _number = (_to_float?stdlib.tofloat(_number):stdlib.toint(_number));
		if('number' != typeof(_percent)) _percent = (_to_float?stdlib.tofloat(_percent):stdlib.toint(_percent));
		// calcular porcentagem
		if(_number && _percent){
			_ret = ((_number / 100) * _percent);
			if(!_to_float) _ret = stdlib.toint(_ret);
		}
		return(_ret);
	},

	// versao original de perc() - ver BUG-10.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: perc_legacy("200","50") devolve 400.
	perc_legacy: function(_number, _percent, _to_float){
		var _ret = 0;
		_to_float = (_to_float ? true : false);
		if('number' != typeof(_number)) _number = (_to_float?stdlib.tofloat(_number):stdlib.toint_legacy(_number));
		if('number' != typeof(_percent)) _percent = (_to_float?stdlib.tofloat(_percent):stdlib.toint_legacy(_number));
		// calcular porcentagem
		if(_number && _percent){
			_ret = ((_number / 100) * _percent);
			if(!_to_float) _ret = stdlib.toint_legacy(_ret);
		}
		return(_ret);
	},

// calculo de velocidade de fluxo
	// [BUG-45] calc_flow_mrate()
	// ANTES: corpo vazio, "return 0" fixo. Publicada em sdk.js e disponivel
	//        para todos os modulos Admin4: quem chamava recebia 0 e concluia
	//        "nao ha trafego", em vez de descobrir que a funcao nao existia.
	// AGORA: implementado o calculo padrao de contador (SNMP): diferenca de
	//        contador dividida pela diferenca de tempo, com tratamento da volta
	//        a zero (counter wrap), que e' o detalhe que costuma ser esquecido.
	//   _act_counter/_old_counter : leituras do contador (bytes, pacotes, ...)
	//   _act_mtime/_old_mtime     : instantes das leituras em MILISSEGUNDOS (stdlib.mtime())
	//   _wrap                     : (opcional) valor maximo do contador, para tratar
	//                               a volta a zero. Padrao: 2^32 (contador de 32 bits)
	// retorna unidades por segundo, 0 se nao for possivel calcular
	// Comportamento antigo preservado em stdlib.calc_flow_mrate_legacy().
	calc_flow_mrate: function(_act_counter, _old_counter, _act_mtime, _old_mtime, _wrap){
		var _c1 = stdlib.tofloat(_act_counter);
		var _c0 = stdlib.tofloat(_old_counter);
		var _t1 = stdlib.tofloat(_act_mtime);
		var _t0 = stdlib.tofloat(_old_mtime);

		// intervalo invalido (leituras fora de ordem ou instantaneas)
		var _dt = (_t1 - _t0) / 1000;
		if(_dt <= 0) return 0;

		var _dc = _c1 - _c0;
		if(_dc < 0){
			// contador voltou a zero (wrap) ou foi reiniciado
			_wrap = stdlib.tofloat(_wrap);
			if(_wrap <= 0) _wrap = 4294967296;	// 2^32
			_dc = (_wrap - _c0) + _c1;
			// diferenca ainda incoerente: equipamento reiniciou, descartar a amostra
			if(_dc < 0 || _dc > _wrap) return 0;
		}
		return(_dc / _dt);
	},

	// versao original de calc_flow_mrate() - ver BUG-45.
	// Mantida para redirecionamento em caso de regressao (modulo que dependa do
	// retorno fixo 0). ATENCAO: nao calcula nada.
	calc_flow_mrate_legacy: function(_act_counter, _old_counter, _act_mtime, _old_mtime){
		return 0;
	},

// auxiliares HTTP
	// conterter objeto em var=value&var2=value2 (querystring)
	// [BUG-26] obj2qs()
	// ANTES: usava escape(), funcao obsoleta desde o ES3 Annex B, que codifica
	//        em Latin-1/%uXXXX e nao em UTF-8 (o 'ç' virava %E7 e o PHP lia
	//        lixo), nao codifica '+' (que numa query string significa espaco,
	//        entao "1+2" chegava ao servidor como "1 2") e trata '/' de forma
	//        inconsistente entre implementacoes.
	// AGORA: encodeURIComponent(), UTF-8, igual ao que obj2uri() ja fazia ao
	//        lado e ao que o motor XHR (23-components.js) ja migrou.
	// Nao alterado (mudaria contrato): sub-objeto continua virando
	//        "[object Object]" - serialize com JSON.stringify antes se precisar
	//        enviar estrutura aninhada.
	// Comportamento antigo preservado em stdlib.obj2qs_legacy().
	obj2qs: function(_input_object, _eq, _dv){
		var _eq_char = '=';
		var _dv_char = '&';
		if('string'==typeof(_eq)) _eq_char = (_eq);
		if('string'==typeof(_dv)) _dv_char = (_dv);
		if('object'!=typeof(_input_object)) return '';
		var _ret = '';
		var _count = 0;
		// encodeURIComponent (UTF-8) e NAO escape(): escape() usa Latin-1/%uXXXX,
		// corrompe acentuacao e nao codifica o '+' (que vira espaco no servidor)
		for(var _kx in _input_object)
			_ret+=(_count++?_dv_char:'')+encodeURIComponent(_kx)+_eq_char+encodeURIComponent(_input_object[_kx]);
		//-
		return(_ret);
	},

	// versao original de obj2qs() - ver BUG-26.
	// Mantida para redirecionamento em caso de regressao: endpoint PHP legado
	// escrito para DESFAZER o escape() (utf8_encode apos urldecode) recebe
	// acentuacao dupla com a versao corrigida.
	obj2qs_legacy: function(_input_object, _eq, _dv){
		var _eq_char = '=';
		var _dv_char = '&';
		if('string'==typeof(_eq)) _eq_char = (_eq);
		if('string'==typeof(_dv)) _dv_char = (_dv);
		if('object'!=typeof(_input_object)) return '';
		var _ret = '';
		var _count = 0;
		for(var _kx in _input_object)
			_ret+=(_count++?_dv_char:'')+escape(_kx)+_eq_char+escape(_input_object[_kx]);
		//-
		return(_ret);
	},
	obj2uri: function(_input_object){
		if('object'!=typeof(_input_object)) return '';
		var _ret = '';
		var _count = 0;
		for(var _kx in _input_object)
			_ret+=(_count++?'&':'')+encodeURIComponent(_kx)+'='+encodeURIComponent(_input_object[_kx]);
		//-
		return(_ret);
	},

// funcoes ajax/xhr
	newAjax: function(){
		var _ret=false;
		var _loc1;
		var _loc2 = {
			0: function(){ return new XMLHttpRequest(); },
			1: function(){ return new ActiveXObject("Msxml2.XMLHTTP"); },
			2: function(){ return new ActiveXObject("Msxml3.XMLHTTP"); },
			3: function(){ return new ActiveXObject("Microsoft.XMLHTTP"); },
			4: function(){ return new ActiveXObject("MSXML2.XMLHTTP.3.0"); },
			5: function(){ return new ActiveXObject("Msxml2.XMLHTTP.4.0"); }
		};
		var _loc3;
		var _loc4;
		for(_loc1 in _loc2){
			_loc3 = _loc2[_loc1];
			try{ _ret = _loc3(); } catch(_loc4){ continue; }
			break;
		}
		return(_ret);
	},

	setHeaders: function(_xhr, _headers){
		if('object'!==typeof(_headers)) return false;
		if('object'!==typeof(_xhr)) return false;
		for(var _k in _headers){
			var _v = _headers[_k];
			try { _xhr.setRequestHeader(_k, _v); } catch(e) {}
		}
	},

	setHeader: function(_xhr, _header, _value){
		var e; try { _xhr.setRequestHeader(_header, _value); } catch(e) {}
	},

	// [BUG-27] httpHelpCode()
	// ANTES: o encadeamento pulava de <300 direto para >=400, entao toda a faixa
	//        3xx (inclusive o 304 Not Modified, resposta legitima e frequente)
	//        era apresentada ao operador como "Unknow status type". A faixa 4xx
	//        era rotulada "No content" (que e' o 204) em vez de erro do cliente,
	//        e o codigo 0 - que XMLHttpRequest.status assume em timeout, queda
	//        de rede ou bloqueio CORS, o erro mais comum - caia no rotulo menos
	//        util possivel. Havia ainda dois erros de grafia em texto exibido
	//        ("Unknow", "Server crazy").
	// AGORA: faixa 3xx presente, 4xx = Client error, 5xx = Server error,
	//        codigo 0 tratado e grafia corrigida.
	// Nota: se estes textos precisarem de traducao, o lugar certo e' o catalogo
	//        core/js/51-jlang.js (regra do AGENTS.md) - tarefa separada.
	// Comportamento antigo preservado em stdlib.httpHelpCode_legacy().
	httpHelpCode: function(_http_code){
		// 0 = requisicao abortada, sem resposta (timeout, rede caiu, CORS)
		if(!_http_code) return("0 - Sem resposta do servidor");
		if(_http_code>=100 && _http_code<200) return(_http_code+" - Information");
		if(_http_code>=200 && _http_code<300) return(_http_code+" - Successful");
		if(_http_code>=300 && _http_code<400) return(_http_code+" - Redirection");
		if(_http_code>=400 && _http_code<500) return(_http_code+" - Client error");
		if(_http_code>=500 && _http_code<600) return(_http_code+" - Server error");
		return(_http_code+" - Unknown status type");
	},

	// versao original de httpHelpCode() - ver BUG-27.
	// Mantida para redirecionamento em caso de regressao (codigo que compare o
	// texto devolvido).
	httpHelpCode_legacy: function(_http_code){
		if(_http_code>=100 && _http_code<200) return(_http_code+" - Information");
		if(_http_code>=200 && _http_code<300) return(_http_code+" - Successful");
		if(_http_code>=400 && _http_code<500) return(_http_code+" - No content");
		if(_http_code>=500 && _http_code<600) return(_http_code+" - Server crazy");
		return(_http_code+" - Unknow status type");
	},

//  funcoes DOM
	set_html: function(_dom_id,_html){
		var _loc1=document.getElementById(_dom_id);
		if(_loc1){
			_loc1.innerHTML=_html;
			return true;
		}
		return false;
	},
	get_html: function(_dom_id){
		var _ret='';
		var _loc1=document.getElementById(_dom_id);
		if(_loc1){
			_ret=_loc1.innerHTML;
			return(_ret);
		}
		return(_ret);
	},
	cut_html: function(_dom_id){
		var _ret='';
		var _loc1=document.getElementById(_dom_id);
		if(_loc1){
			_ret=_loc1.innerHTML;
			_loc1.innerHTML = '';
			return(_ret);
		}
		return(_ret);
	},

	// retorna objeto DOM que representa a tag html
	getdom: function(_dom_id){
		if('string'!=typeof(_dom_id) || _dom_id=='') return false;
		var _loc1=document.getElementById(_dom_id);
		if(_loc1)return(_loc1);
		return false;
	},

	// retornar se um DOM existe (pelo id)
	domexist: function(_dom_id){
		if(typeof(_dom_id)!='string' || _dom_id == '') return false;
		var _loc1 = document.getElementById(_dom_id);
		return(_loc1 ? true:false);
	},


	// setar classe css
	css: function(_dom_id,_class_name){
		var _loc1=document.getElementById(_dom_id);
		if(!_loc1)return(0);
		_loc1.className=_class_name;
		return(1);
	},
	// alternar entre duas classes css num dom
	// parametros: domid, classe a ocultar, classe a mostrar
	//
	// [BUG-20] altcss() / ifcss()
	// ANTES: as duas usavam o retorno de getElementById sem verificar se o
	//        elemento existe - situacao rotineira (widget destruido ou ainda
	//        nao desenhado que recebe um timer, uma resposta XHR atrasada ou um
	//        evento pendente). O TypeError interrompia a funcao chamadora,
	//        normalmente no meio de um redesenho, deixando a interface pela
	//        metade. Todas as vizinhas (css, addcss, delcss, getcss, hideshow,
	//        style, setdompos, setdomsize, setfocus, seltext) ja verificavam.
	//        As duas tambem nao tinham retorno: devolviam undefined sempre.
	// AGORA: guarda de DOM inexistente e retorno no padrao de css()
	//        (0 = DOM nao encontrado, 1 = aplicado).
	// Comportamento antigo preservado em altcss_legacy() / ifcss_legacy().
	altcss: function(_dom_id,_active_class_name,_alternative_class_name){
		var _loc1=document.getElementById(_dom_id);
		if(!_loc1) return(0);
		if(_loc1.className==_active_class_name){
			_loc1.className=_alternative_class_name;
		}else{
			_loc1.className=_active_class_name;
		}
		return(1);
	},

	ifcss: function(_dom_id,_is_true,classtrue,classfalse){
		var _loc1=document.getElementById(_dom_id);
		if(!_loc1) return(0);
		if(_is_true){
			_loc1.className=classtrue;
		}else{
			_loc1.className=classfalse;
		}
		return(1);
	},

	// versoes originais de altcss() / ifcss() - ver BUG-20.
	// Mantidas para redirecionamento em caso de regressao.
	// ATENCAO: disparam TypeError quando o elemento nao existe.
	altcss_legacy: function(_dom_id,_active_class_name,_alternative_class_name){
		var _loc1=document.getElementById(_dom_id);
		if(_loc1.className==_active_class_name){
			_loc1.className=_alternative_class_name;
		}else{
			_loc1.className=_active_class_name;
		}
	},

	ifcss_legacy: function(_dom_id,_is_true,classtrue,classfalse){
		var _loc1=document.getElementById(_dom_id);
		if(_is_true){
			_loc1.className=classtrue;
		}else{
			_loc1.className=classfalse;
		}
	},

	ifcsshave: function(_dom_id,_is_true,classtrue,classfalse){
		if(_is_true){
			stdlib.delcss(_dom_id, classfalse);
			stdlib.addcss(_dom_id, classtrue);
			return true;
		}else{
			stdlib.delcss(_dom_id, classtrue);
			stdlib.addcss(_dom_id, classfalse);
			return false;
		}
	},


	/* adicionar classe ao objeto dom, nao remover as classes atuais, impedir duplicidade */
	addcss: function(_dom_id, _new_class_name){
		var _loc1 = document.getElementById(_dom_id);
		if(!_loc1) return 0;
		_loc1.classList.add(_new_class_name);
		return 1;
	},
	delcss: function(_dom_id, _del_class_name){
		var _loc1 = document.getElementById(_dom_id);
		if(!_loc1) return 0;
		_loc1.classList.remove(_del_class_name);
		//var _loc2 = stdlib.trim(stdlib.str_replace(_del_class_name,"",_loc1.className));
		//_loc1.className = _loc2;
		return 1;
	},

	// obter nome de classes css de um DOM
	getcss: function(_dom_id){
		var _loc1 = document.getElementById(_dom_id);
		if(!_loc1) return('');
		return(_loc1.className);
	},
	
	
	// obter representacao de tamanho para uso em tamanho/posicao
	//
	// [BUG-36] parse_style_size()
	// ANTES: a regra era binaria - "tem %" ou "e' pixel". Tudo que nao continha
	//        '%' passava por toint() (que descarta o que vem depois do numero) e
	//        recebia 'px' a forca, destruindo qualquer outra unidade CSS:
	//          '1.5em' virava '1px', '2rem' virava '2px',
	//          '10px 20px' (shorthand) virava '10px'.
	//        'calc(100% - 10px)' escapava so por conter um '%'.
	//        Como esta funcao e' o filtro por onde passam TODOS os tamanhos de
	//        mkstyle() e style(), qualquer widget que aceitasse font_size:'1.2em'
	//        ou padding:'4px 8px' recebia um valor sem sentido, sem aviso.
	// AGORA: valor CSS ja completo (unidade explicita, funcao calc/var/min/max/
	//        clamp, shorthand com varios valores ou palavra-chave) e' devolvido
	//        intacto. Numero puro e texto sem unidade continuam virando 'px',
	//        como antes.
	// Comportamento antigo preservado em stdlib.parse_style_size_legacy().
	parse_style_size: function(_input_size){
		var _tof = typeof(_input_size);

		if(_tof=='number'){
			// converter numero para string
			_input_size = _input_size.toString();
		// tipo incoerente
		}else if(_tof!='string') return _input_size;

		if(_input_size=='auto') return _input_size;
		if(_input_size=='inherit' || _input_size=='initial' || _input_size=='unset') return _input_size;

		// retirar espacos
		// rtrim
		while(_input_size.charAt((_input_size.length -1))==" ") _input_size=_input_size.substr(0,_input_size.length-1);
		// ltrim
		while(_input_size.charAt(0)==" ") _input_size=_input_size.replace(_input_size.charAt(0),"");

		// valor CSS ja completo: unidade explicita, funcao (calc/var/min/max/clamp)
		// ou shorthand com varios valores - devolver intacto.
		// Sem isto, '1.5em' virava '1px' e '10px 20px' virava '10px'.
		if(/^[+-]?(\d+\.?\d*|\.\d+)(px|em|rem|ex|ch|vw|vh|vmin|vmax|cm|mm|in|pt|pc|q)$/i.test(_input_size))
			return(_input_size);
		if(/^(calc|var|min|max|clamp)\(/i.test(_input_size)) return(_input_size);
		if(_input_size.indexOf(' ') > -1) return(_input_size);	// shorthand: "10px 20px"

		// porcentagem nao encontrada, usar pixel
		if(_input_size.indexOf('%',0) === -1) _input_size=stdlib.toint(_input_size)+"px";
		return(_input_size);

		/*
		if(!stdlib.strpos(_input_size,'%')) _input_size=stdlib.toint(_input_size)+"px";
		return(_input_size);
		*/
	},

	// versao original de parse_style_size() - ver BUG-36.
	// Mantida para redirecionamento em caso de regressao (layout ajustado em
	// cima do truncamento). ATENCAO: '1.5em' devolve '1px'.
	parse_style_size_legacy: function(_input_size){
		var _tof = typeof(_input_size);

		if(_tof=='number'){
			// converter numero para string
			_input_size = _input_size.toString();
		// tipo incoerente
		}else if(_tof!='string') return _input_size;

		if(_input_size=='auto') return _input_size;

		// retirar espacos
		// rtrim
		while(_input_size.charAt((_input_size.length -1))==" ") _input_size=_input_size.substr(0,_input_size.length-1);
		// ltrim
		while(_input_size.charAt(0)==" ") _input_size=_input_size.replace(_input_size.charAt(0),"");

		// porcentagem nao encontrada, usar pixel
		if(_input_size.indexOf('%',0) === -1) _input_size=stdlib.toint_legacy(_input_size)+"px";
		return(_input_size);
	},

	// recebe um valor em pixel e retorna numerico, se o valor for em porcentagem, usa total para calcular relatividade
	//
	// [BUG-35] get_px_size()
	// ANTES: "if(stdlib.strpos(_input_size,'%'))". strpos() esta CORRETO (devolve
	//        a posicao, ou false quando nao encontra, igual ao PHP); o erro e'
	//        usar esse retorno como booleano, porque tanto 0 quanto false sao
	//        falsos em JS. Um valor como '%50' (o '%' na posicao 0) caia no ramo
	//        de pixel e toint('%50') devolvia 0. O proprio autor ja tinha
	//        detectado a armadilha em parse_style_size(), onde o teste com
	//        strpos esta comentado e trocado por indexOf(...) === -1.
	// AGORA: comparacao explicita com !== false.
	// Comportamento antigo preservado em stdlib.get_px_size_legacy().
	get_px_size: function(_input_size, _total_size){
		// !== false : strpos devolve 0 quando o '%' esta na primeira posicao,
		// e 0 e' falso em JS (mesmo motivo do teste comentado em parse_style_size)
		if(stdlib.strpos(_input_size,'%') !== false){
			// retirar o '%' antes de converter: em '%50' o simbolo vem na frente
			// e toint('%50') devolveria 0 (parseInt para no primeiro caractere)
			var _pc=stdlib.toint(stdlib.str_replace('%','',_input_size));
			var _total = stdlib.toint(_total_size);
			_input_size = ((_total/100)*_pc);
		}else{
			_input_size=stdlib.toint(_input_size);
		}
		return(_input_size);
	},

	// versao original de get_px_size() - ver BUG-35.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: get_px_size_legacy('%50',200) devolve 0.
	get_px_size_legacy: function(_input_size, _total_size){
		if(stdlib.strpos(_input_size,'%')){
			var _pc=stdlib.toint_legacy(_input_size);
			var _total = stdlib.toint_legacy(_total_size);
			_input_size = ((_total/100)*_pc);
		}else{
			_input_size=stdlib.toint_legacy(_input_size);
		}
		return(_input_size);
	},

	// construir estilo inline
	//
	// [BUG-22] mkstyle()
	// ANTES: 1) a tríade minheight/min-height/min_height gerava 'height:' (falta
	//           o "min-"), deixando o elemento com altura FIXA em vez de minima
	//           - erro de copia, ja que 'minwidth' logo acima esta correto;
	//        2) fontweight/font_weight gerava 'font-wight:', propriedade
	//           inexistente que o navegador descarta em silencio;
	//        3) o filtro usava nothing(), e nothing(0) e' true por definicao,
	//           entao top:0, left:0, margin_left:0 e z:0 - valores legitimos e
	//           frequentes em posicionamento absoluto - eram descartados;
	//        4) os valores livres (display, position, background, border, float,
	//           clear, gradient, font_family, ...) eram inseridos crus. Como a
	//           saida vai para dentro de style="...", um valor vindo de dado
	//           remoto podia fechar o atributo antes da hora e injetar um
	//           manipulador de evento.
	// AGORA: 1) 'min-height:'; 2) 'font-weight:'; 3) o filtro descarta apenas
	//        undefined/null/'' (o zero passa); 4) aspas, < e > sao removidos dos
	//        valores de texto uma unica vez, logo apos o filtro (remover e' mais
	//        seguro que escapar: valor de CSS legitimo raramente precisa de
	//        aspas - font-family: "Arial" funciona sem elas).
	// Comportamento antigo preservado em stdlib.mkstyle_legacy().
	mkstyle: function(_input_object){
		var _style = '';
		var _loc1;
		//'background-color: red;';
		if('object'!=typeof(_input_object)) return('');

		// criar!
		for(_loc1 in _input_object){
			var _value = _input_object[_loc1];
			// nao usar nothing(): ele descarta o zero, e "top:0"/"left:0" sao validos
			if('object'==typeof(_value) || 'function'==typeof(_value)) continue;
			if('undefined'==typeof(_value) || _value===null || _value==='') continue;
			// o resultado vai para dentro de style="..." : aspas, < e > quebrariam
			// o atributo e permitiriam injetar HTML/manipuladores de evento
			if('string'==typeof(_value))
				_value = _value.split('"').join('').split("'").join('')
				               .split('<').join('').split('>').join('');
			_loc1=stdlib.strtolower(_loc1);
			switch(_loc1){
				case 'marginleft':
				case 'margin_left':
					_style += 'margin-left:'+stdlib.parse_style_size(_value)+';';
					break;
				case 'marginright':
				case 'margin_right':
					_style += 'margin-right:'+stdlib.parse_style_size(_value)+';';
					break;
				case 'margintop':
				case 'margin_top':
					_style += 'margin-top:'+stdlib.parse_style_size(_value)+';';
					break;
				case 'marginbottom':
				case 'margin_bottom':
					_style += 'margin-bottom:'+stdlib.parse_style_size(_value)+';';
					break;

				case 'display':
					_style += 'display:'+_value+';';
					break;

				case 'position':
					_style += 'position:'+_value+';';
					break;

				case 'width':
					_style += 'width:'+stdlib.parse_style_size(_value)+';';
					break;
				case 'height':
					_style += 'height:'+stdlib.parse_style_size(_value)+';';
					break;
				case 'minwidth':
				case 'min-width':
				case 'min_width':
					_style += 'min-width:'+stdlib.parse_style_size(_value)+';';
					break;
				case 'minheight':
				case 'min-height':
				case 'min_height':
					_style += 'min-height:'+stdlib.parse_style_size(_value)+';';
					break;
				case 'left':
					_style += 'left:'+stdlib.parse_style_size(_value)+';';
					break;
				case 'right':
					_style += 'right:'+stdlib.parse_style_size(_value)+';';
					break;

				case 'top':
					_style += 'top:'+stdlib.parse_style_size(_value)+';';
					break;

				case 'bottom':
					_style += 'bottom:'+stdlib.parse_style_size(_value)+';';
					break;

				case 'backgroundcolor':
				case 'background_color':
				case 'bgcolor':
					_style += 'background-color:'+_value+';';
					break;

				case 'gradient': // instrucao completa do gradiente em background
					_style += _value;
					break;
				case 'background':
					_style += 'background:'+_value+';';
					break;
					
				case 'border':
					_style += 'border:'+_value+';';
					break;
				
				case 'float':
					_style += 'float:'+_value+';';
					break;
				case 'clear':
					_style += 'clear:'+_value+';';
					break;

				case 'fontsize':
				case 'font_size':
					_style += 'font-size:'+stdlib.parse_style_size(_value)+';';
					break;
				
				case 'fontfamily':
				case 'font_family':
					_style += 'font-family:'+_value+';';
					break;

				case 'fontstyle':
				case 'font_style':
					_style += 'font-style:'+_value+';';
					break;

				case 'fontweight':
				case 'font_weight':
					_style += 'font-weight:'+_value+';';
					break;
					
				case 'zindex':
				case 'z_index':
				case 'z':
					_style += 'z-index: '+_value+';';
					break;
				default:
					continue;
			}
		}

		return(_style);
	},

	// versao original de mkstyle() - ver BUG-22.
	// Mantida para redirecionamento em caso de regressao (layout que dependa da
	// omissao de top:0/left:0). ATENCAO: gera 'height:' para min-height,
	// 'font-wight:' para font-weight, descarta valor zero e nao escapa os
	// valores livres.
	mkstyle_legacy: function(_input_object){
		var _style = '';
		var _loc1;
		if('object'!=typeof(_input_object)) return('');

		for(_loc1 in _input_object){
			var _value = _input_object[_loc1];
			if('object'==typeof(_value) || 'function'==typeof(_value)||stdlib.nothing_legacy(_value)) continue;
			_loc1=stdlib.strtolower(_loc1);
			switch(_loc1){
				case 'marginleft':
				case 'margin_left':
					_style += 'margin-left:'+stdlib.parse_style_size_legacy(_value)+';';
					break;
				case 'marginright':
				case 'margin_right':
					_style += 'margin-right:'+stdlib.parse_style_size_legacy(_value)+';';
					break;
				case 'margintop':
				case 'margin_top':
					_style += 'margin-top:'+stdlib.parse_style_size_legacy(_value)+';';
					break;
				case 'marginbottom':
				case 'margin_bottom':
					_style += 'margin-bottom:'+stdlib.parse_style_size_legacy(_value)+';';
					break;

				case 'display':
					_style += 'display:'+_value+';';
					break;

				case 'position':
					_style += 'position:'+_value+';';
					break;

				case 'width':
					_style += 'width:'+stdlib.parse_style_size_legacy(_value)+';';
					break;
				case 'height':
					_style += 'height:'+stdlib.parse_style_size_legacy(_value)+';';
					break;
				case 'minwidth':
				case 'min-width':
				case 'min_width':
					_style += 'min-width:'+stdlib.parse_style_size_legacy(_value)+';';
					break;
				case 'minheight':
				case 'min-height':
				case 'min_height':
					_style += 'height:'+stdlib.parse_style_size_legacy(_value)+';';
					break;
				case 'left':
					_style += 'left:'+stdlib.parse_style_size_legacy(_value)+';';
					break;
				case 'right':
					_style += 'right:'+stdlib.parse_style_size_legacy(_value)+';';
					break;

				case 'top':
					_style += 'top:'+stdlib.parse_style_size_legacy(_value)+';';
					break;

				case 'bottom':
					_style += 'bottom:'+stdlib.parse_style_size_legacy(_value)+';';
					break;

				case 'backgroundcolor':
				case 'background_color':
				case 'bgcolor':
					_style += 'background-color:'+_value+';';
					break;

				case 'gradient': // instrucao completa do gradiente em background
					_style += _value;
					break;
				case 'background':
					_style += 'background:'+_value+';';
					break;

				case 'border':
					_style += 'border:'+_value+';';
					break;

				case 'float':
					_style += 'float:'+_value+';';
					break;
				case 'clear':
					_style += 'clear:'+_value+';';
					break;

				case 'fontsize':
				case 'font_size':
					_style += 'font-size:'+stdlib.parse_style_size_legacy(_value)+';';
					break;

				case 'fontfamily':
				case 'font_family':
					_style += 'font-family:'+_value+';';
					break;

				case 'fontstyle':
				case 'font_style':
					_style += 'font-style:'+_value+';';
					break;

				case 'fontweight':
				case 'font_weight':
					_style += 'font-wight:'+_value+';';
					break;

				case 'zindex':
				case 'z_index':
				case 'z':
					_style += 'z-index: '+_value+';';
					break;
				default:
					continue;
			}
		}

		return(_style);
	},

	hideshow: function(_dom_id, _status){
		var _dom=document.getElementById(_dom_id);
		if(!_dom)return false;
		_dom.style.display= _status?'block':'none';
		return true;
	},

	// setar propriedades style em um dom
	//
	// [BUG-21] style()
	// ANTES: 1) font_size testava o valor ATUAL do elemento
	//           (if(!nothing(_loc2.style.fontSize))), que e' '' em qualquer
	//           elemento sem estilo inline - a atribuicao nunca acontecia no
	//           caso normal. O teste estava na variavel errada;
	//        2) left/right/top/bottom faziam toint(_value)+"px" direto,
	//           destruindo porcentagem ({left:'50%'} virava left:50px),
	//           enquanto width/height ja usavam parse_style_size();
	//        3) margin/padding passavam pelo parse_style_size(), que truncava
	//           o shorthand ('10px 20px' virava '10px', '0 auto' virava '0px');
	//        4) o bloco "if('string'==typeof(...))" era INALCANCAVEL, porque o
	//           teste anterior ('object'!=typeof) ja capturava string. Alem
	//           disso, elemento.style = "texto" e' atribuicao a uma propriedade
	//           oficialmente somente-leitura (funciona por tolerancia).
	// AGORA: 1) o teste passou para o valor RECEBIDO; 2) as quatro posicoes
	//        usam parse_style_size(); 3) shorthand em texto passa intacto (o
	//        BUG-36 corrigiu parse_style_size, e valor numerico continua indo
	//        para px); 4) bloco morto removido e texto aplicado via cssText.
	// Comportamento antigo preservado em stdlib.style_legacy().
	style: function(_dom_id,_style_to_set){
		var _loc1;
		var _loc2=document.getElementById(_dom_id);
		if(!_loc2)return(0);
		// texto puro: aplicar como cssText (o antigo "if string" era inalcancavel,
		// pois o teste anterior ja capturava string)
		if('object'!=typeof(_style_to_set) || _style_to_set===null){
			if('string'==typeof(_style_to_set)) _loc2.style.cssText = _style_to_set;
			return(1);
		}
		for(_loc1 in _style_to_set){
			var _value = _style_to_set[_loc1];
			//if('object'==typeof(_value)||'function'==typeof(_value)||stdlib.nothing(_value)) continue;
			_loc1=stdlib.strtolower(_loc1);
			switch(_loc1){
				case 'marginleft':
				case 'margin_left':
					_loc2.style.marginLeft=stdlib.parse_style_size(_value);
					break;
				case 'marginright':
				case 'margin_right':
					_loc2.style.marginRight=stdlib.parse_style_size(_value);
					break;
				case 'margintop':
				case 'margin_top':
					_loc2.style.marginTop=stdlib.parse_style_size(_value);
					break;
				case 'marginbottom':
				case 'margin_bottom':
					_loc2.style.marginBottom=stdlib.parse_style_size(_value);
					break;
				case 'margin':
					// shorthand pode ter varios valores ("10px 20px", "0 auto")
					_loc2.style.margin=('string'==typeof(_value)?_value:stdlib.parse_style_size(_value));
					break;

				case 'paddingleft':
				case 'padding_left':
					_loc2.style.paddingLeft=stdlib.parse_style_size(_value);
					break;
				case 'paddingright':
				case 'padding_right':
					_loc2.style.paddingRight=stdlib.parse_style_size(_value);
					break;
				case 'paddingtop':
				case 'padding_top':
					_loc2.style.paddingTop=stdlib.parse_style_size(_value);
					break;
				case 'paddingbottom':
				case 'padding_bottom':
					_loc2.style.paddingBottom=stdlib.parse_style_size(_value);
					break;
				case 'padding':
					// shorthand pode ter varios valores ("10px 20px", "4px 8px")
					_loc2.style.padding=('string'==typeof(_value)?_value:stdlib.parse_style_size(_value));
					break;


				case 'display':
					_loc2.style.display=_value;
					break;

				case 'position':
					_loc2.style.position=_value;
					break;

				case 'width':
					_loc2.style.width=stdlib.parse_style_size(_value);
					break;
				case 'height':
					_loc2.style.height=stdlib.parse_style_size(_value);
					break;
				case 'minwidth':
				case 'min-width':
				case 'min_width':
					_loc2.style.minWidth=stdlib.parse_style_size(_value);
					break;
				case 'minheight':
				case 'min-height':
				case 'min_height':
					_loc2.style.minHeight=stdlib.parse_style_size(_value);
					break;
				// as quatro posicoes preservam '%' (antes: toint()+"px")
				case 'left':
					_loc2.style.left = stdlib.parse_style_size(_value);
					break;
				case 'right':
					_loc2.style.right = stdlib.parse_style_size(_value);
					break;

				case 'top':
					_loc2.style.top = stdlib.parse_style_size(_value);
					break;

				case 'bottom':
					_loc2.style.bottom = stdlib.parse_style_size(_value);
					break;


				case 'backgroundcolor':
				case 'background_color':
				case 'bgcolor':
					_loc2.style.backgroundColor = _value;
					break;

				case 'background':
					_loc2.style.background = _value;
					break;
					
				case 'border':
					_loc2.style.border = _value;
					break;

				case 'color':
					_loc2.style.color = _value;
					break;
				
				//case 'float':
				//	_loc2.style.float = _value;
				//	break;

				case 'fontsize':
				case 'font_size':
					// o teste era feito no valor ATUAL do elemento (sempre vazio), o
					// que impedia qualquer atribuicao; o certo e' testar o valor recebido
					if(!stdlib.nothing(_value)) _loc2.style.fontSize=stdlib.parse_style_size(_value);
					break;
				
				case 'fontfamily':
				case 'font_family':
					_loc2.style.fontFamily = _value;
					break;

				case 'fontstyle':
				case 'font_style':
					_loc2.style.fontStyle = _value;
					break;

				case 'fontweight':
				case 'font_weight':
					_loc2.style.fontWeight = _value;
					break;

			}
		}
		return(1);
	},

	// versao original de style() - ver BUG-21.
	// Mantida para redirecionamento em caso de regressao (layout ajustado com
	// font_size sendo ignorado, ou com left/top forcados a pixel).
	style_legacy: function(_dom_id,_style_to_set){
		var _loc1;
		var _loc2=document.getElementById(_dom_id);
		if(!_loc2)return(0);
		if('object'!=typeof(_style_to_set)){
			_loc2.style = _style_to_set;
			return(1);
		}
		// bloco inalcancavel no original, mantido para fidelidade
		if('string'==typeof(_style_to_set)){
			_loc2.style = _style_to_set;
			return 1;
		}
		for(_loc1 in _style_to_set){
			var _value = _style_to_set[_loc1];
			_loc1=stdlib.strtolower(_loc1);
			switch(_loc1){
				case 'marginleft':
				case 'margin_left':
					_loc2.style.marginLeft=stdlib.parse_style_size_legacy(_value);
					break;
				case 'marginright':
				case 'margin_right':
					_loc2.style.marginRight=stdlib.parse_style_size_legacy(_value);
					break;
				case 'margintop':
				case 'margin_top':
					_loc2.style.marginTop=stdlib.parse_style_size_legacy(_value);
					break;
				case 'marginbottom':
				case 'margin_bottom':
					_loc2.style.marginBottom=stdlib.parse_style_size_legacy(_value);
					break;
				case 'margin':
					_loc2.style.margin=stdlib.parse_style_size_legacy(_value);
					break;

				case 'paddingleft':
				case 'padding_left':
					_loc2.style.paddingLeft=stdlib.parse_style_size_legacy(_value);
					break;
				case 'paddingright':
				case 'padding_right':
					_loc2.style.paddingRight=stdlib.parse_style_size_legacy(_value);
					break;
				case 'paddingtop':
				case 'padding_top':
					_loc2.style.paddingTop=stdlib.parse_style_size_legacy(_value);
					break;
				case 'paddingbottom':
				case 'padding_bottom':
					_loc2.style.paddingBottom=stdlib.parse_style_size_legacy(_value);
					break;
				case 'padding':
					_loc2.style.padding=stdlib.parse_style_size_legacy(_value);
					break;

				case 'display':
					_loc2.style.display=_value;
					break;

				case 'position':
					_loc2.style.position=_value;
					break;

				case 'width':
					_loc2.style.width=stdlib.parse_style_size_legacy(_value);
					break;
				case 'height':
					_loc2.style.height=stdlib.parse_style_size_legacy(_value);
					break;
				case 'minwidth':
				case 'min-width':
				case 'min_width':
					_loc2.style.minWidth=stdlib.parse_style_size_legacy(_value);
					break;
				case 'minheight':
				case 'min-height':
				case 'min_height':
					_loc2.style.minHeight=stdlib.parse_style_size_legacy(_value);
					break;
				case 'left':
					_value=stdlib.toint_legacy(_value)+"px";
					_loc2.style.left = _value;
					break;
				case 'right':
					_value=stdlib.toint_legacy(_value)+"px";
					_loc2.style.right = _value;
					break;

				case 'top':
					_value=stdlib.toint_legacy(_value)+"px";
					_loc2.style.top = _value;
					break;

				case 'bottom':
					_value=stdlib.toint_legacy(_value)+"px";
					_loc2.style.bottom = _value;
					break;

				case 'backgroundcolor':
				case 'background_color':
				case 'bgcolor':
					_loc2.style.backgroundColor = _value;
					break;

				case 'background':
					_loc2.style.background = _value;
					break;

				case 'border':
					_loc2.style.border = _value;
					break;

				case 'color':
					_loc2.style.color = _value;
					break;

				case 'fontsize':
				case 'font_size':
					if(!stdlib.nothing_legacy(_loc2.style.fontSize)) _loc2.style.fontSize=stdlib.parse_style_size_legacy(_value);
					break;

				case 'fontfamily':
				case 'font_family':
					_loc2.style.fontFamily = _value;
					break;

				case 'fontstyle':
				case 'font_style':
					_loc2.style.fontStyle = _value;
					break;

				case 'fontweight':
				case 'font_weight':
					_loc2.style.fontWeight = _value;
					break;

			}
		}
		return(1);
	},

	// obter valor de INPUT
	//
	// [BUG-18] getvalue()
	// ANTES: "if(_loc1.value)" testava VERACIDADE, nao existencia. As strings
	//        "0" e "" sao ambas falsas em JS, entao um campo preenchido com zero
	//        era indistinguivel de um campo vazio e devolvia ''. Vale tambem
	//        para <select> cuja opcao selecionada tem value="0" - o padrao em
	//        praticamente todo formulario Admin4 ("nenhum", "desativado").
	//        Em uform, um campo numerico com 0 era submetido como vazio e a
	//        validacao acusava "campo em branco" com o campo visivelmente
	//        preenchido.
	// AGORA: testa existencia da propriedade (undefined/null). Elementos sem
	//        propriedade value (uma div) continuam devolvendo ''.
	// Comportamento antigo preservado em stdlib.getvalue_legacy().
	getvalue: function(_dom_id){
		var _loc1 = stdlib.getdom(_dom_id);
		var _loc2='';
		// testar EXISTENCIA e nao veracidade: value "0" e' falso em JS e
		// era devolvido como string vazia
		if(_loc1) if('undefined'!=typeof(_loc1.value) && _loc1.value!==null) _loc2=_loc1.value;
		return(_loc2);
	},

	// versao original de getvalue() - ver BUG-18.
	// Mantida para redirecionamento em caso de regressao (codigo que usa
	// if(getvalue(id)) como teste de "campo preenchido").
	// ATENCAO: campo com valor "0" devolve string vazia.
	getvalue_legacy: function(_dom_id){
		var _loc1 = stdlib.getdom(_dom_id);
		var _loc2='';
		if(_loc1) if(_loc1.value) _loc2=_loc1.value;
		return(_loc2);
	},
	getchecked: function(_dom_id){
		var _loc1 = stdlib.getdom(_dom_id);
		var _loc2=0;
		if(_loc1 && typeof(_loc1.checked)!='undefined') _loc2=(_loc1.checked?1:0);
		return(_loc2);
	},
	// alterar valores de INPUTs
	setvalue: function(_dom_id,_value){
		var _loc1=stdlib.getdom(_dom_id);
		var _loc2=false;
		if(_loc1){
			_loc1.value=_value;
			_loc2=true;
		}
		return(_loc2);
	},

	// [BUG-35] setdomsize()
	// ANTES: 1) "if(stdlib.strpos(_width,'%'))" - strpos devolve a posicao, e 0
	//           (o '%' na primeira posicao) e' falso em JS, entao o valor caia
	//           no ramo de pixel e virava NaN/0;
	//        2) "if(_width){...}" e' falso para ZERO, entao
	//           setdomsize('d',0,0) nao fazia nada - zerar a largura/altura de
	//           um elemento (esconder, colapsar um painel) simplesmente nao
	//           funcionava.
	// AGORA: 1) comparacao explicita com !== false; 2) ">= 0" aplica o zero.
	// ATENCAO: quem chamava com 0 esperando "nao mexer" passa a ver o elemento
	//        colapsar - conferir wide, jstab, jframe.
	// Comportamento antigo preservado em stdlib.setdomsize_legacy().
	setdomsize: function(_dom_id,_width,_height){
		var _loc1=document.getElementById(_dom_id);
		if(!_loc1)return false;
		var _hw = 0;
		var _hh = 0;
		// verificar tamanhos com pixels
		if(stdlib.strpos(_width,'%') !== false){
			// largura em porcentagem
			_hw = 1;
		}else{
			// largura em pixels
			_width=stdlib.toint(_width);
			// >= 0 : zerar a largura e' operacao valida (if(_width) ignorava o zero)
			if(_width >= 0){ _width=_width+'px'; _hw=1 }
		}
		if(stdlib.strpos(_height,'%') !== false){
			// altura em porcentagem
			_hh = 1;
		}else{
			// altura em pixels
			_height=stdlib.toint(_height);
			if(_height >= 0){ _height=_height+'px'; _hh=1 }
		}

		// alterar largura
		if(_hw)_loc1.style.width=_width;
		// alterar altura
		if(_hh)_loc1.style.height=_height;

		return true;
	},

	// versao original de setdomsize() - ver BUG-35.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: ignora largura/altura zero e trata '%50' como pixel.
	setdomsize_legacy: function(_dom_id,_width,_height){
		var _loc1=document.getElementById(_dom_id);
		if(!_loc1)return false;
		var _hw = 0;
		var _hh = 0;
		// verificar tamanhos com pixels
		if(stdlib.strpos(_width,'%')){
			// largura em porcentagem
			_hw = 1;
		}else{
			// largura em pixels
			_width=stdlib.toint_legacy(_width);
			if(_width){ _width=_width+'px'; _hw=1 }
		}
		if(stdlib.strpos(_height,'%')){
			// altura em porcentagem
			_hh = 1;
		}else{
			// altura em pixels
			_height=stdlib.toint_legacy(_height);
			if(_height){ _height=_height+'px'; _hh=1 }
		}

		// alterar largura
		if(_hw)_loc1.style.width=_width;
		// alterar altura
		if(_hh)_loc1.style.height=_height;

		return true;
	},

	// obter tamanho e posicao de um dom
	//
	// [BUG-33] getdommetrics()
	// ANTES: 1) a estrutura prometia 12 campos, mas 'right' e 'bottom' eram
	//           declarados e NUNCA calculados - voltavam 0 mesmo com found=1, e
	//           quem os usasse posicionava tudo no canto superior esquerdo;
	//        2) width/height eram lidos primeiro de style.width, e toint('50%')
	//           devolve 50 - uma largura em porcentagem virava 50 pixels, sem
	//           nenhuma indicacao de erro;
	//        3) o fallback usava _loc1.width, propriedade que so existe em
	//           img/canvas/video: para uma div, um campo declarado como numero
	//           voltava undefined.
	// AGORA: 1) right/bottom calculados; 2) a medida real (offsetWidth) vem
	//        primeiro e o estilo inline e' so fallback; 3) toint() no fallback.
	//        O campo 'switdh' (erro de digitacao historico) foi MANTIDO por
	//        compatibilidade - sdk.js e' consumido por varios modulos - e agora
	//        existe tambem 'swidth', com a grafia correta.
	// Nao alterado (mudaria posicionamento de wide/jsmenu/udialog, exige teste
	//        visual): o laco de offsetParent ignora rolagem, position:fixed e
	//        transformacoes CSS; getBoundingClientRect() resolveria.
	// Comportamento antigo preservado em stdlib.getdommetrics_legacy().
	getdommetrics: function(_dom_id){
		var _ret = {
			found: 0,
			width: 0,
			height: 0,
			x:0, y:0,
			ax:0, ay:0,
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			switdh: 0,
			swidth: 0,
			sheight: 0
		};

		var _loc1 = stdlib.getdom(_dom_id);
		var _loc2;
		var _loc3;
		if(!_loc1) return(_ret);
		_ret.found = 1;
		// posicoes proprias
		_ret.x = _loc1.offsetLeft;
		_ret.y = _loc1.offsetTop;
		// medida real primeiro: style.width em '%' viraria pixel via toint()
		_ret.width = stdlib.toint(_loc1.offsetWidth);
		_ret.height = stdlib.toint(_loc1.offsetHeight);
		_ret.left = _loc1.offsetLeft;
		_ret.top = _loc1.offsetTop;
		_ret.switdh = _loc1.scrollWidth;
		_ret.sheight = _loc1.scrollHeight;
		if(!_ret.width) _ret.width = stdlib.toint(_loc1.style.width);
		if(!_ret.height) _ret.height = stdlib.toint(_loc1.style.height);
		// .width/.height so existem em img/canvas/video - toint evita undefined
		if(!_ret.switdh) _ret.switdh = stdlib.toint(_loc1.width);
		if(!_ret.sheight) _ret.sheight = stdlib.toint(_loc1.height);

		// right/bottom eram declarados e nunca calculados (sempre 0)
		_ret.right = _ret.left + _ret.width;
		_ret.bottom = _ret.top + _ret.height;

		// 'switdh' e erro de digitacao historico; mantido por compatibilidade
		// (sdk.js e' consumido por varios modulos). 'swidth' e' o nome correto.
		_ret.swidth = _ret.switdh;

		// posicoes absolutas
		for (_loc2=0, _loc3=0; _loc1 != null; _loc2 += _loc1.offsetLeft, _loc3 += _loc1.offsetTop, _loc1 = _loc1.offsetParent);
		_ret.ax = _loc2;
		_ret.ay = _loc3;

		return(_ret);
	},

	// versao original de getdommetrics() - ver BUG-33.
	// Mantida para redirecionamento em caso de regressao (codigo que some
	// right/bottom assumindo 0, ou que espere width vindo do estilo inline).
	getdommetrics_legacy: function(_dom_id){
		var _ret = {
			found: 0,
			width: 0,
			height: 0,
			x:0, y:0,
			ax:0, ay:0,
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			switdh: 0,
			sheight: 0
		};

		var _loc1 = stdlib.getdom(_dom_id);
		var _loc2;
		var _loc3;
		if(!_loc1) return(_ret);
		_ret.found = 1;
		// posicoes proprias
		_ret.x = _loc1.offsetLeft;
		_ret.y = _loc1.offsetTop;
		_ret.width = stdlib.toint_legacy(_loc1.style.width);
		_ret.height = stdlib.toint_legacy(_loc1.style.height);
		_ret.left = _loc1.offsetLeft;
		_ret.top = _loc1.offsetTop;
		_ret.switdh = _loc1.scrollWidth;
		_ret.sheight = _loc1.scrollHeight;
		if(!_ret.width) _ret.width = _loc1.offsetWidth;
		if(!_ret.height) _ret.height = _loc1.offsetHeight;
		if(!_ret.switdh) _ret.switdh = _loc1.width;
		if(!_ret.sheight) _ret.sheight = _loc1.height;

		// posicoes absolutas
		for (_loc2=0, _loc3=0; _loc1 != null; _loc2 += _loc1.offsetLeft, _loc3 += _loc1.offsetTop, _loc1 = _loc1.offsetParent);
		_ret.ax = _loc2;
		_ret.ay = _loc3;

		return(_ret);
	},

	// obter tamanho e posicao de um dom
	getdomsize: function(_dom_id){
		var _ret = {width: 0, height: 0 };
		var _loc1 = stdlib.getdom(_dom_id);
		if(!_loc1) return(_ret);
		// posicoes proprias
		// largura
		_ret.width = stdlib.toint(_loc1.offsetWidth);
		if(!_ret.width) _ret.width = stdlib.toint(_loc1.style.width);

		// altura
		_ret.height = stdlib.toint(_loc1.offsetHeight);
		if(!_ret.height) _ret.height = stdlib.toint(_loc1.style.height);

		// obter medidas de padding
		_ret.padding_top = stdlib.toint(_loc1.style.paddingTop);
		_ret.padding_right = stdlib.toint(_loc1.style.paddingRight);
		_ret.padding_bottom = stdlib.toint(_loc1.style.paddingBottom);
		_ret.padding_left = stdlib.toint(_loc1.style.paddingLeft);
		_ret.padding_horizontal = _ret.padding_right + _ret.padding_left;
		_ret.padding_vertical = _ret.padding_top + _ret.padding_bottom;

		return(_ret);
	},



	getabsolutepos: function(_dom_id){
		var _loc1 = stdlib.getdom(_dom_id);
		var _loc2;
		var _loc3;
		var _ret = {x:0, y:0};
		for (_loc2=0, _loc3=0; _loc1 != null; _loc2 += _loc1.offsetLeft, _loc3 += _loc1.offsetTop, _loc1 = _loc1.offsetParent);
		_ret.x = _loc2; _ret.y = _loc3;
		return(_ret);
	},

	setdompos: function(_dom_id,_top,_left){
		var _loc1=document.getElementById(_dom_id);
		if(!_loc1) return false;
		_loc1.style.left=_left+'px';
		_loc1.style.top=_top+'px';
		return true;
	},

	setfocus: function(_dom_id){
		var _loc1 = document.getElementById(_dom_id);
		if(_loc1){
			_loc1.focus();
			return(1);
		}
		return(0);
	},
	
	seltext: function(_dom_id){
		var _loc1 = document.getElementById(_dom_id);
		if(_loc1){
			_loc1.select();
			return(1);
		}
		return(0);
	},
	
	// [BUG-47] domdelete()
	// ANTES: chamava _ret.parentNode.removeChild() sem verificar o pai. Um
	//        elemento criado com createElement e ainda nao inserido - ou ja
	//        removido por outro caminho de limpeza (o _cleanup do widget e o
	//        _clean do barramento cm_* tentando remover o mesmo elemento) - tem
	//        parentNode null e a chamada disparava TypeError. A funcao tambem
	//        nao devolvia nada (a variavel se chama _ret, mas o return faltava),
	//        entao o chamador nao sabia se removeu, se nao existia ou se deu erro.
	// AGORA: verifica o pai e devolve true/false, como as funcoes DOM vizinhas.
	// Lembrete: removeChild desconecta da arvore mas nao libera manipuladores
	//        registrados como propriedade - apagar a referencia no _cleanup do
	//        widget continua sendo necessario.
	// Comportamento antigo preservado em stdlib.domdelete_legacy().
	domdelete: function(_dom_id){
		var _ret=document.getElementById(_dom_id);
		if(!_ret) return false;
		// elemento pode estar fora da arvore (criado e nao inserido, ou ja
		// removido por outro caminho de limpeza): parentNode seria null
		if(!_ret.parentNode) return false;
		_ret.parentNode.removeChild(_ret);
		return true;
	},

	// versao original de domdelete() - ver BUG-47.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: dispara TypeError com elemento sem pai e nao devolve nada.
	domdelete_legacy: function(_dom_id){
		var _ret=document.getElementById(_dom_id);
		if(_ret) _ret.parentNode.removeChild(_ret);
	},

	// [BUG-23] addchild()
	// ANTES: validava que os ids nao eram strings vazias, mas nunca verificava
	//        se o elemento MAE existe:
	//        document.getElementById(_master).appendChild(...) disparava
	//        TypeError sempre que o container tivesse sido removido antes do
	//        callback (timer, XHR, animacao - rotineiro em wide e jstab). Pior:
	//        o elemento novo ja tinha sido criado, entao sobrava um no orfao em
	//        memoria. A funcao irma appendChild() sempre fez a verificacao.
	//        Havia ainda o caso do id duplicado: um segundo elemento com o mesmo
	//        id era criado e ficava inacessivel (getElementById devolve o
	//        primeiro) - outro vazamento silencioso.
	// AGORA: o DOM mae e' verificado ANTES de criar o filho, e id ja em uso
	//        devolve 0 sem criar nada. Retorno segue o contrato existente
	//        (0 = argumento/estado invalido, 1 = criado).
	// Comportamento antigo preservado em stdlib.addchild_legacy().
	addchild: function(_master_dom_id, _new_dom_id, _tag_obj){
		if(_new_dom_id==''||_master_dom_id=='') return(0);

		/* dom mae precisa existir ANTES de criar o filho (senao sobra elemento orfao) */
		var _master = document.getElementById(_master_dom_id);
		if(!_master) return(0);

		/* id ja em uso: criar outro com o mesmo id torna os dois inacessiveis */
		if(document.getElementById(_new_dom_id)) return(0);

		/* criar dom */
		var _loc1 = "div";
		if('object'==typeof(_tag_obj) && _tag_obj.type) _loc1=_tag_obj.type;
		var _loc2 = document.createElement(_loc1);
		/* id */
		_loc2.setAttribute('id', _new_dom_id);
		/* parametros e atributos */
		if('object'==typeof(_tag_obj)){
			if(_tag_obj.html) _loc2.innerHTML =  _tag_obj.html;
			if(_tag_obj.style) _loc2.setAttribute('style', _tag_obj.style);
			if(_tag_obj.tagclass) _loc2.setAttribute('class', _tag_obj.tagclass);
			if(_tag_obj.onclick) _loc2.onclick = _tag_obj.onclick;
		}
		/* inserir na tag mae */
		_master.appendChild(_loc2);
		return(1);
	},

	// versao original de addchild() - ver BUG-23.
	// Mantida para redirecionamento em caso de regressao (widget que recrie o
	// mesmo id contando com o comportamento anterior).
	// ATENCAO: dispara TypeError quando o DOM mae nao existe.
	addchild_legacy: function(_master_dom_id, _new_dom_id, _tag_obj){
		if(_new_dom_id==''||_master_dom_id=='') return(0);
		/* criar dom */
		var _loc1 = "div";
		if('object'==typeof(_tag_obj) && _tag_obj.type) _loc1=_tag_obj.type;
		var _loc2 = document.createElement(_loc1);
		/* id */
		_loc2.setAttribute('id', _new_dom_id);
		/* parametros e atributos */
		if('object'==typeof(_tag_obj)){
			if(_tag_obj.html) _loc2.innerHTML =  _tag_obj.html;
			if(_tag_obj.style) _loc2.setAttribute('style', _tag_obj.style);
			if(_tag_obj.tagclass) _loc2.setAttribute('class', _tag_obj.tagclass);
			if(_tag_obj.onclick) _loc2.onclick = _tag_obj.onclick;
		}
		/* inserir na tag mae */
		document.getElementById(_master_dom_id).appendChild(_loc2);
		return(1);
	},

	// [BUG-24] appendChild()
	// ANTES: todos os atributos eram aplicados com setAttribute(). Um
	//        manipulador passado como FUNCAO (onclick: function(){...}) era
	//        convertido em TEXTO e gravado como conteudo do atributo: o
	//        navegador compilava esse texto como corpo do manipulador inline,
	//        produzindo uma expressao de funcao que ninguem chama. O elemento
	//        aparecia na tela e nao respondia ao clique, sem nenhuma mensagem
	//        no console. (A funcao irma addchild() ja fazia certo:
	//        _loc2.onclick = _tag_obj.onclick.)
	//        Havia ainda: "if(_vle=='')" com comparacao frouxa, que descartava
	//        atributo com valor 0 (0 == '' e' true em JS), e um "case 'type':
	//        continue; break;" inalcancavel dentro do switch.
	// AGORA: funcao e' atribuida como PROPRIEDADE do elemento (manipulador de
	//        verdade); objeto nao vira atributo ("[object Object]"); a
	//        comparacao de descarte e' estrita; o case morto foi removido.
	//        Handler passado como string ("alert(1)") continua indo por
	//        setAttribute, como antes.
	// Comportamento antigo preservado em stdlib.appendChild_legacy().
	appendChild: function(_master_dom_id, _tag_obj){
		// Argumentos inaceitaveis
		if(_master_dom_id=='') return false;

		// Dom mestre nao existe
		var _main_dom = document.getElementById(_master_dom_id);
		if(!_main_dom) return false;

		// propriedades padrao
		var _df_obj = {
			id: '',
			name: '',
			type: 'div',
			style: '',
			class: '',
			onclick: '',
			ondblclick: '',
			onmouseup: '',
			onmousedown: '',
			onmousemove: ''
		};
		if('object'!=typeof(_tag_obj))
			_tag_obj = _df_obj;
		else
			_tag_obj = stdlib.objjoin(_tag_obj, _df_obj);
		//-

		// Criar objeto dom
		var _new_dom = document.getElementById(_tag_obj.id);
		if(!_new_dom) _new_dom = document.createElement(_tag_obj.type);
		for(var _attr in _tag_obj){
			var _vle = _tag_obj[_attr];
			// comparacao estrita: _vle==0 tambem satisfaz _vle=='' em JS
			if(_vle==='' || 'undefined'==typeof(_vle) || _vle===null) continue;
			if(_attr=='type') continue;
			switch(_attr){
				case 'html':
					_new_dom.innerHTML = _vle;
					break;
				default:
					// funcao (onclick, onmouseover, ...) TEM que ser atribuida como
					// propriedade: setAttribute converteria a funcao em texto e o
					// manipulador nunca seria chamado
					if('function'==typeof(_vle)){
						_new_dom[_attr] = _vle;
						break;
					}
					// objeto nao vira atributo ("[object Object]")
					if('object'==typeof(_vle)) break;
					_new_dom.setAttribute(_attr, _vle);
			}
		}

		// inserir na tag mae
		_main_dom.appendChild(_new_dom);
		return _new_dom;
	},

	// versao original de appendChild() - ver BUG-24.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: descarta manipuladores passados como funcao e atributos com
	// valor 0.
	appendChild_legacy: function(_master_dom_id, _tag_obj){
		// Argumentos inaceitaveis
		if(_master_dom_id=='') return false;

		// Dom mestre nao existe
		var _main_dom = document.getElementById(_master_dom_id);
		if(!_main_dom) return false;

		// propriedades padrao
		var _df_obj = {
			id: '',
			name: '',
			type: 'div',
			style: '',
			class: '',
			onclick: '',
			ondblclick: '',
			onmouseup: '',
			onmousedown: '',
			onmousemove: ''
		};
		if('object'!=typeof(_tag_obj))
			_tag_obj = _df_obj;
		else
			_tag_obj = stdlib.objjoin_legacy(_tag_obj, _df_obj);
		//-

		// Criar objeto dom
		var _new_dom = document.getElementById(_tag_obj.id);
		if(!_new_dom) _new_dom = document.createElement(_tag_obj.type);
		for(var _attr in _tag_obj){
			var _vle = _tag_obj[_attr];
			if(_vle=='') continue;
			if(_attr=='type') continue;
			switch(_attr){
				case 'html':
					_new_dom.innerHTML = _vle;
					break;
				default:
					_new_dom.setAttribute(_attr, _vle);
			}
		}

		// inserir na tag mae
		_main_dom.appendChild(_new_dom);
		return _new_dom;
	},

// mapa de conversao string para html
	get_html_translation_table: function(table, quote_style) {
		var entities = {};
		var hash_map = {};
		var decimal = 0;
		var symbol = '';
		var constMappingTable = {};
		var constMappingQuoteStyle = {};
		var useTable = {};
		var useQuoteStyle = {};
		
		// Translate arguments
		constMappingTable[0] = 'HTML_SPECIALCHARS';
		constMappingTable[1] = 'HTML_ENTITIES';
		constMappingQuoteStyle[0] = 'ENT_NOQUOTES';
		constMappingQuoteStyle[2] = 'ENT_COMPAT';
		constMappingQuoteStyle[3] = 'ENT_QUOTES';
		
		useTable = !isNaN(table) ? constMappingTable[table] : table ? table.toUpperCase() : 'HTML_SPECIALCHARS';
		useQuoteStyle = !isNaN(quote_style) ? constMappingQuoteStyle[quote_style] : quote_style ? quote_style.toUpperCase() : 'ENT_COMPAT';
		
		if(useTable !== 'HTML_SPECIALCHARS' && useTable !== 'HTML_ENTITIES'){
			throw new Error("Table: " + useTable + ' not supported');
		}
		
		entities['38'] = '&amp;';
		if (useTable === 'HTML_ENTITIES') {
			entities['160'] = '&nbsp;'; entities['161'] = '&iexcl;'; entities['162'] = '&cent;'; entities['163'] = '&pound;';
			entities['164'] = '&curren;'; entities['165'] = '&yen;'; entities['166'] = '&brvbar;'; entities['167'] = '&sect;';
			entities['168'] = '&uml;'; entities['169'] = '&copy;'; entities['170'] = '&ordf;'; entities['171'] = '&laquo;';
			entities['172'] = '&not;'; entities['173'] = '&shy;'; entities['174'] = '&reg;'; entities['175'] = '&macr;';
			entities['176'] = '&deg;'; entities['177'] = '&plusmn;'; entities['178'] = '&sup2;'; entities['179'] = '&sup3;';
			entities['180'] = '&acute;'; entities['181'] = '&micro;'; entities['182'] = '&para;'; entities['183'] = '&middot;';
			entities['184'] = '&cedil;'; entities['185'] = '&sup1;'; entities['186'] = '&ordm;'; entities['187'] = '&raquo;';
			entities['188'] = '&frac14;'; entities['189'] = '&frac12;'; entities['190'] = '&frac34;'; entities['191'] = '&iquest;';
			entities['192'] = '&Agrave;'; entities['193'] = '&Aacute;'; entities['194'] = '&Acirc;'; entities['195'] = '&Atilde;';
			entities['196'] = '&Auml;'; entities['197'] = '&Aring;'; entities['198'] = '&AElig;'; entities['199'] = '&Ccedil;';
			entities['200'] = '&Egrave;'; entities['201'] = '&Eacute;'; entities['202'] = '&Ecirc;'; entities['203'] = '&Euml;';
			entities['204'] = '&Igrave;'; entities['205'] = '&Iacute;'; entities['206'] = '&Icirc;'; entities['207'] = '&Iuml;';
			entities['208'] = '&ETH;'; entities['209'] = '&Ntilde;'; entities['210'] = '&Ograve;'; entities['211'] = '&Oacute;';
			entities['212'] = '&Ocirc;'; entities['213'] = '&Otilde;'; entities['214'] = '&Ouml;'; entities['215'] = '&times;';
			entities['216'] = '&Oslash;'; entities['217'] = '&Ugrave;'; entities['218'] = '&Uacute;'; entities['219'] = '&Ucirc;';
			entities['220'] = '&Uuml;'; entities['221'] = '&Yacute;'; entities['222'] = '&THORN;'; entities['223'] = '&szlig;';
			entities['224'] = '&agrave;'; entities['225'] = '&aacute;'; entities['226'] = '&acirc;'; entities['227'] = '&atilde;';
			entities['228'] = '&auml;'; entities['229'] = '&aring;'; entities['230'] = '&aelig;'; entities['231'] = '&ccedil;';
			entities['232'] = '&egrave;'; entities['233'] = '&eacute;'; entities['234'] = '&ecirc;'; entities['235'] = '&euml;';
			entities['236'] = '&igrave;'; entities['237'] = '&iacute;'; entities['238'] = '&icirc;'; entities['239'] = '&iuml;';
			entities['240'] = '&eth;'; entities['241'] = '&ntilde;'; entities['242'] = '&ograve;'; entities['243'] = '&oacute;';
			entities['244'] = '&ocirc;'; entities['245'] = '&otilde;'; entities['246'] = '&ouml;'; entities['247'] = '&divide;';
			entities['248'] = '&oslash;'; entities['249'] = '&ugrave;'; entities['250'] = '&uacute;'; entities['251'] = '&ucirc;';
			entities['252'] = '&uuml;'; entities['253'] = '&yacute;'; entities['254'] = '&thorn;'; entities['255'] = '&yuml;';
		}
		if(useQuoteStyle !== 'ENT_NOQUOTES'){
			entities['34'] = '&quot;';
		}
		if(useQuoteStyle === 'ENT_QUOTES'){
			entities['39'] = '&#39;';
		}
		entities['60'] = '&lt;';
		entities['62'] = '&gt;';
		// ascii decimals to real symbols
		for(decimal in entities){
			symbol = String.fromCharCode(decimal);
			hash_map[symbol] = entities[decimal];
		}
		return hash_map;
	},

// conversao string para HTML
	// [BUG-06] htmlentities()
	// ANTES: aspas duplas saiam como &amp;quot; (dupla codificacao).
	//        get_html_translation_table() monta o mapa por codigo decimal e
	//        insere o 38 ('&') primeiro de proposito, mas o mapa final e'
	//        produzido por um for..in sobre chaves inteiras, que percorre em
	//        ORDEM NUMERICA - logo 34 ('"') vem antes de 38 ('&').
	//        htmlentities aplicava as substituicoes nessa ordem: primeiro
	//        " -> &quot;, e em seguida o & recem-criado -> &amp;.
	//        ('<' e '>' escapavam por acaso, por virem depois do 38.)
	//        Efeito visivel: em uform o campo com "polegada 5"" virava
	//        "polegada 5&quot;" na tela apos qualquer redesenho, e o valor
	//        errado era o submetido; a cada redesenho o & era reescapado.
	// AGORA: o '&' e' sempre a PRIMEIRA substituicao, independente da ordem do
	//        for..in, e e' pulado no laco.
	//        Removido tambem o "if(false === get_html_translation_table(...))":
	//        codigo morto - a funcao dispara excecao para tabela invalida e
	//        nunca devolve false; aqui a tabela e' constante.
	// Comportamento antigo preservado em stdlib.htmlentities_legacy().
	htmlentities: function(string, quote_style, charset, double_encode){
		var hash_map = {};
		var symbol = '';
		var entity = '';
		string += '';
		double_encode = !!double_encode || double_encode == null;

		// get_html_translation_table dispara excecao (nunca devolve false) para
		// tabela invalida; aqui a tabela e' constante, entao nao ha o que tratar
		hash_map = stdlib.get_html_translation_table('HTML_ENTITIES', quote_style);
		hash_map["'"] = '&#039;';

		if(double_encode){
			// O '&' TEM que ser trocado primeiro: senao os '&' gerados pelas
			// demais entidades (&quot;, &lt;, ...) sao reescapados para &amp;
			if('undefined'!=typeof(hash_map['&'])){
				string = string.split('&').join(hash_map['&']);
			}
			for(symbol in hash_map){
				if(symbol === '&') continue;	// ja tratado acima
				entity = hash_map[symbol];
				string = string.split(symbol).join(entity);
			}
		}else{
			string = string.replace(/([\s\S]*?)(&(?:#\d+|#x[\da-f]+|[a-z][\da-z]*);|$)/g, function (ignore, text, entity) {
				return stdlib.htmlentities(text, quote_style, charset) + entity;
			});
		}
		return string;
	},

	// versao original de htmlentities() - ver BUG-06.
	// Mantida para redirecionamento em caso de regressao (dados historicos ja
	// gravados com a codificacao dupla).
	// ATENCAO: aspas duplas viram &amp;quot;.
	htmlentities_legacy: function(string, quote_style, charset, double_encode){
		var hash_map = {};
		var symbol = '';
		var entity = '';
		string += '';
		double_encode = !!double_encode || double_encode == null;

		if(false === (hash_map = stdlib.get_html_translation_table('HTML_ENTITIES',quote_style))){
			return false;
		}
		hash_map["'"] = '&#039;';

		if(double_encode){
			for(symbol in hash_map){
				entity = hash_map[symbol];
				string = string.split(symbol).join(entity);
			}
		}else{
			string = string.replace(/([\s\S]*?)(&(?:#\d+|#x[\da-f]+|[a-z][\da-z]*);|$)/g, function (ignore, text, entity) {
				return stdlib.htmlentities_legacy(text, quote_style, charset) + entity;
			});
		}
		return string;
	},

// funcoes debug
	// [BUG-28] debug() / logit()
	// ANTES: 1) debug() fazia console.log SEMPRE, fora do if - a flag
	//           debug_enable controlava apenas o painel HTML. Em producao isso
	//           enche o console e, pior, paga o custo de montar a string em todo
	//           laco de desenho, inclusive quando ninguem vai ler (jchart,
	//           jgauge e jtable com cm_engine repetem isso a cada ciclo);
	//        2) logit() concatenava o texto CRU no innerHTML do painel #debug -
	//           texto vindo do servidor ou do usuario com <img src=x onerror=..>
	//           executava script, e tags no meio do log simplesmente sumiam da
	//           tela;
	//        3) debug() inseria no TOPO e logit() no FIM: usando as duas, o
	//           painel ficava ilegivel;
	//        4) innerHTML cumulativo reconstroi todo o painel a cada linha (O(n^2)).
	// AGORA: 1) debug() respeita debug_enable tambem no console e delega para
	//           logit() (fim da duplicacao e da divergencia de ordem);
	//        2) o painel e' montado com createTextNode - imune a HTML;
	//        3) as duas anexam no fim;
	//        4) appendChild no lugar da reconstrucao, com limite de linhas.
	//        O console continua recebendo quando NAO ha painel #debug na pagina
	//        (o caso do desenvolvedor com o DevTools aberto) e sempre que
	//        debug_console for ligado.
	// Para restaurar o comportamento antigo numa investigacao:
	//        stdlib.debug_enable=1; stdlib.debug_console=1;
	// Comportamento antigo preservado em debug_legacy() / logit_legacy().
	debug_enable: 0,
	debug_console: 0,	// 1 = espelhar no console do navegador
	debug_maxlines: 500,	// limite de linhas no painel #debug
	debug: function(_textlog,_force_log){
		if(!stdlib.debug_enable && !_force_log) return;
		stdlib.logit(_textlog);
	},
	logit: function(_textlog){
		var _loc1=stdlib.getdom('debug');
		var _log = stdlib.time() + ": " + stdlib.tostring(_textlog);
		if(_loc1){
			// escapar: o texto pode vir do servidor ou do usuario e seria
			// interpretado como HTML dentro do painel
			var _line = document.createElement('div');
			_line.appendChild(document.createTextNode(_log));
			_loc1.appendChild(_line);
			// limitar o painel: innerHTML cumulativo degrada em O(n^2)
			while(stdlib.debug_maxlines > 0 && _loc1.childNodes.length > stdlib.debug_maxlines)
				_loc1.removeChild(_loc1.firstChild);
		}
		if(stdlib.debug_console || !_loc1) console.log(_log);
	},

	// versoes originais de debug() / logit() - ver BUG-28.
	// Mantidas para redirecionamento em caso de regressao (log que dependa do
	// console incondicional, da ordem invertida ou de HTML no painel).
	// ATENCAO: logit_legacy injeta HTML sem escape no painel #debug.
	debug_legacy: function(_textlog,_force_log){
		console.log(stdlib.time_legacy()+": "+_textlog);
		if(stdlib.debug_enable||_force_log){
			var _loc1=stdlib.getdom('debug');
			if(_loc1) _loc1.innerHTML=stdlib.time_legacy()+": "+_textlog+"<br>"+_loc1.innerHTML;
		}
	},
	logit_legacy: function(_textlog){
		var _loc1=stdlib.getdom('debug');
		var _log = stdlib.time_legacy() + ": " + stdlib.tostring(_textlog);
		if(_loc1) _loc1.innerHTML=_loc1.innerHTML+"<br>"+_log;
		console.log(_log);
	},

	// retornar string do objeto para depuracao
	//
	// [BUG-05] debugobj()
	// ANTES: sem protecao contra ciclo - registrar em log um objeto que
	//        referencia a si mesmo (um no DOM, ou um objeto de widget guardado
	//        no proprio registry) derrubava a chamada com RangeError. Como
	//        tostring() delega objetos para ca e logit() delega para tostring(),
	//        a ferramenta de depuracao quebrava exatamente na hora de depurar.
	//        Alem disso: null saia como "{}", array era indistinguivel de objeto
	//        e as aspas do conteudo das strings nao eram escapadas.
	// AGORA: lista de objetos ja visitados corta o ciclo ('{*circular*}'), null
	//        sai como "null", array sai entre colchetes e as aspas do conteudo
	//        sao escapadas.
	// _seen: uso interno, objetos ja visitados (protecao contra ciclo)
	// Comportamento antigo preservado em stdlib.debugobj_legacy().
	debugobj: function(_obj, _seen){
		var _idx;
		var _ret = '';
		var _c = 0;
		var _i;
		var _tof = typeof(_obj);

		switch(_tof){
			case 'number':
				return _obj.toString();
				break;
			case 'string':
				return '"'+_obj.split('"').join('\\"')+'"';
				break;
			case 'boolean':
				return _obj?'true':'false';
				break;
			case 'object':
				if(_obj===null) return 'null';
				// protecao contra referencia circular (DOM, registries de widget)
				_seen = (_seen instanceof Array ? _seen : []);
				for(_i=0; _i<_seen.length; _i++) if(_seen[_i]===_obj) return '{*circular*}';
				_seen.push(_obj);
				for(_idx in _obj){
					_ret += ( _c ? ',' : '' ) + _idx + ':' + stdlib.debugobj(_obj[_idx], _seen);
					_c++;
				}
				if(_obj instanceof Array) return '['+_ret+']';
				break;
			case 'function':
				//_ret = _obj.toString();
				return _obj.toString();
				break;
			default:
				return '';
		}
		return '{'+_ret+'}';
	},

	// versao original de debugobj() - ver BUG-05.
	// Mantida para redirecionamento em caso de regressao (saida de log que
	// dependa do formato antigo). ATENCAO: estoura a pilha com objeto circular.
	debugobj_legacy: function(_obj){
		var _idx;
		var _ret = '';
		var _c = 0;
		var _tof = typeof(_obj);

		switch(_tof){
			case 'number':
				return _obj.toString();
				break;
			case 'string':
				return '"'+_obj+'"';
				break;
			case 'boolean':
				return _obj?'true':'false';
				break;
			case 'object':
				for(_idx in _obj){
					_ret += ( _c ? ',' : '' ) + _idx + ':' + stdlib.debugobj_legacy(_obj[_idx]);
					_c++;
				}
				break;
			case 'function':
				return _obj.toString();
				break;
			default:
				return '';
		}
		return '{'+_ret+'}';
	},



	// funcoes de utilitarios de conversao string para numero NID

	charcode: function(string){
		var str=string+'';
		var code=str.charCodeAt(0);
		if(0xD800<=code&&code<=0xDBFF){
			var hi=code;
			if(str.length===1){
				return code;
			}
			var low=str.charCodeAt(1);
			if(!low){}
			return((hi-0xD800)*0x400)+(low-0xDC00)+0x10000;
		}
		if(0xDC00 <= code && code <= 0xDFFF){
			return code;
		}
		return code;
	},

	// converter string em numero unico
	//
	// [BUG-08] str2number() - chaves de Object.prototype
	// ANTES: o cache era um objeto literal, que herda Object.prototype.
	//        Consultar obj['toString'] devolvia a FUNCAO herdada (nao e'
	//        undefined), entao a funcao achava que a string ja estava
	//        cadastrada e devolvia uma funcao no lugar do numero. Com
	//        '__proto__' era pior: a atribuicao e' ignorada pelo motor JS e a
	//        leitura devolve Object.prototype (um objeto). Como todo widget faz
	//        _nid = str2number(_sid), um id de DOM chamado "toString",
	//        "valueOf" ou "__proto__" registrava o componente numa chave
	//        invalida e ele nunca mais era encontrado, sem erro nenhum.
	// AGORA: cache em Object.create(null) (sem heranca) e consulta com
	//        hasOwnProperty. O contador saiu de dentro do cache (era __count,
	//        que colidia conceitualmente com as chaves de tamanho) e virou
	//        propriedade propria do stdlib.
	//
	// [BUG-44] str2number() - colisao de _nid e cache sem limite
	// ANTES: a sequencia comecava em 1, no MESMO espaco de numeracao que
	//        importxid() usa para ids numericos de HTML (id="1", id="2", comuns
	//        em linhas de tabela geradas pelo servidor): str2number('meu_widget')
	//        podia devolver 2 e colidir com importxid('2') dentro do mesmo
	//        registry de widget - o segundo componente sobrescrevia o primeiro
	//        e sumia da lista. Alem disso o cache nunca era liberado: numa
	//        pagina aberta o dia inteiro criando ids dinamicos, crescia
	//        indefinidamente.
	// AGORA: os _nid de texto comecam em str2numdb_base (1000000), bem acima da
	//        faixa de ids numericos usados em HTML, e existe str2number_free()
	//        para liberar uma string do cache (chamar no _cleanup do widget
	//        quando o id for gerado dinamicamente).
	// ATENCAO: os _nid gerados a partir de texto mudam de 1,2,3... para
	//        1000001,1000002,... Como sao recriados a cada carga de pagina, nao
	//        ha estado a migrar - so nao pode haver codigo que assuma _nid==1
	//        para o primeiro componente.
	// Comportamento antigo preservado em stdlib.str2number_legacy() (com cache
	// proprio, str2numdb_legacy, para nao interferir no novo).
	//
	// ATENCAO: Object.create(null) e' obrigatorio - com objeto literal, textos
	// como "toString", "valueOf" ou "__proto__" batem em Object.prototype
	str2numdb: (Object.create ? Object.create(null) : {}),
	// Os _nid gerados a partir de texto comecam bem acima da faixa de ids
	// numericos usados em HTML, para nao colidirem com importxid(numero).
	str2numdb_base: 1000000,
	str2numdb_count: 0,
	str2number: function(str){
		var _len;
		var _nid = 0;
		var _db;
		str = str + ''; _len = str.length;

		// indexar pelo tamanho da string para facilitar busca e cadastro
		if(!Object.prototype.hasOwnProperty.call(stdlib.str2numdb, _len))
			stdlib.str2numdb[_len] = (Object.create ? Object.create(null) : {});
		_db = stdlib.str2numdb[_len];

		if(!Object.prototype.hasOwnProperty.call(_db, str)){
			// definir
			stdlib.str2numdb_count++;
			_db[str] = stdlib.str2numdb_base + stdlib.str2numdb_count;
			_nid = _db[str];
		}else{
			// ja esta definido
			_nid = _db[str];
		}
		return _nid;
	},

	// [BUG-44] remover uma string do cache de _nid (funcao NOVA).
	// Chamar no _cleanup do widget quando o id for descartavel (gerado
	// dinamicamente); ids fixos de pagina nao precisam ser removidos.
	str2number_free: function(str){
		var _len;
		str = str + ''; _len = str.length;
		if(!Object.prototype.hasOwnProperty.call(stdlib.str2numdb, _len)) return 0;
		if(!Object.prototype.hasOwnProperty.call(stdlib.str2numdb[_len], str)) return 0;
		delete stdlib.str2numdb[_len][str];
		return 1;
	},

	// versao original de str2number() - ver BUG-08 e BUG-44.
	// Mantida para redirecionamento em caso de regressao (codigo que assuma
	// _nid pequeno). Usa cache proprio para nao interferir na versao corrigida.
	// ATENCAO: devolve funcao/objeto para "toString", "valueOf" e "__proto__".
	str2numdb_legacy: {__count: 0},
	str2number_legacy: function(str){
		var _len;
		var _nid = 0;
		str = str + ''; _len = str.length;

		// indexar pelo tamanho da string para facilitar busca e cadastro
		if(typeof(stdlib.str2numdb_legacy[_len])!='object') stdlib.str2numdb_legacy[_len] = {};
		if(typeof(stdlib.str2numdb_legacy[_len][str])=='undefined'){
			// definir
			stdlib.str2numdb_legacy.__count++;
			stdlib.str2numdb_legacy[_len][str] = stdlib.str2numdb_legacy.__count;
			_nid = stdlib.str2numdb_legacy.__count;
		}else{
			// ja esta definido
			_nid = stdlib.str2numdb_legacy[_len][str];
		}
		return _nid;
	},

	importxid: function(xid){
		var _nid = 0;
		var _xid = xid;
		var _loc1 = ('number'==typeof(_xid));
		var _loc2 = stdlib.is_numeric(_xid);
		if(_loc1 || _loc2){
			_nid = stdlib.toint(_xid);
		}else if('string'==typeof(_xid)){
			_nid = stdlib.str2number(_xid);
		}
		return(_nid);
	},

	// funcoes de integraçao javascript

	/* eval de script dentro de texto respondido em ajahx request */
	//
	// [BUG-41] eval_script()
	// ANTES: eval_script() e js_run() eram duas funcoes com o mesmo regex e o
	//        mesmo comportamento (diferindo apenas na guarda nothing()) - toda
	//        correcao precisava ser feita duas vezes, e a divergencia ja tinha
	//        comecado.
	// AGORA: a implementacao unica esta em js_run() e eval_script() virou alias,
	//        criado no fim do arquivo junto aos demais aliases. Nenhum chamador
	//        precisa mudar; o retorno passa de undefined/false para o numero de
	//        blocos executados.
	// Comportamento antigo preservado em stdlib.eval_script_legacy().
	eval_script_legacy: function(_input_string){
		if(stdlib.nothing_legacy(_input_string)) return false;
		var _re = /<script[^>]*>([\s\S]*?)<\/script>/gi, _m;
		while((_m = _re.exec(_input_string)) !== null){ if(_m[1]!=="") eval(_m[1]); }
	},

	// funcoes de teste de navegador
	is_ie: function (){
		var _loc1 = navigator.userAgent;
		if(_loc1.indexOf('MSIE')>-1) return true;
		return false;
	},
	
	is_chrome: function(){
		var _loc1 = navigator.userAgent;
		if(_loc1.indexOf('Chrome')>-1) return true;
		return false;
	},
	
	is_firefox: function(){
		var _loc1 = navigator.userAgent;
		if(_loc1.indexOf('Firefox')>-1&&_loc1.indexOf('Navigator')===-1) return true;
		return false;
	},
	
	is_safari: function(){
		var _loc1 = navigator.userAgent;
		if(_loc1.indexOf('Chrome')===-1&&_loc1.indexOf('Safari')>-1) return true;
		return false;
	},
	
	is_opera: function(){
		var _loc1 = navigator.userAgent;
		if(_loc1.indexOf('Opera')>-1) return true;
		return false;
	},
	
	is_netscape: function(){
		var _loc1 = navigator.userAgent;
		if(_loc1.indexOf('Navigator')>-1) return true;
		return false;
	},
	
	is_konqueror: function(){
		var _loc1 = navigator.userAgent;
		if(_loc1.indexOf('konqueror')>-1) return true;
		return false;
	},

	is_ipad: function(){
		if((navigator.userAgent.match(/iPad/i))) return true;
		return false;
	},



	// funcoes complementares javascript
	//
	// [BUG-41] js_run()
	// ANTES: 1) <script src="..."> era silenciosamente ignorado - o regex
	//           captura so o CONTEUDO entre as tags, e uma tag externa tem
	//           conteudo vazio: o arquivo nunca era carregado e nao havia aviso;
	//        2) erro de sintaxe no primeiro bloco derrubava a funcao que estava
	//           processando a resposta XHR e os blocos seguintes nem eram
	//           tentados;
	//        3) sem retorno - nao havia como saber se algum script rodou;
	//        4) implementacao duplicada em eval_script() (ver BUG-41 acima).
	// AGORA: 1) <script src> e' carregado inserindo a tag no head;
	//        2) cada bloco roda em try/catch e o erro vai para o log;
	//        3) devolve a quantidade de blocos executados com sucesso;
	//        4) implementacao unica: eval_script e' alias desta.
	// ATENCAO: scripts externos passam a ser carregados DE FATO - uma resposta
	//        de servidor com <script src> que nunca rodou passara a rodar.
	// O uso de eval aqui e' intencional: e' assim que o framework executa script
	//        embutido em resposta XHR (cm_engine_*) - a resposta do servidor
	//        precisa ser confiavel.
	// Comportamento antigo preservado em stdlib.js_run_legacy().
	// detecta e executa todos os blocos <script> de um texto.
	// retorna a quantidade de blocos executados com sucesso.
	js_run: function(_input_string){
		if(stdlib.nothing(_input_string)) return 0;
		if('string'!=typeof(_input_string)) return 0;
		var _re = /<script([^>]*)>([\s\S]*?)<\/script>/gi, _m, _n = 0;
		while((_m = _re.exec(_input_string)) !== null){
			// <script src="..."> nao tem corpo: carregar o arquivo, senao a tag
			// era silenciosamente descartada
			var _src = /\ssrc\s*=\s*["']?([^"'\s>]+)/i.exec(_m[1]);
			if(_src){
				var _tag = document.createElement('script');
				_tag.type = 'text/javascript';
				_tag.src = _src[1];
				document.getElementsByTagName('head')[0].appendChild(_tag);
				_n++;
				continue;
			}
			if(_m[2]==="") continue;
			// erro em um bloco nao pode impedir a execucao dos demais
			try{ eval(_m[2]); _n++; }
			catch(_e){ stdlib.logit('js_run: erro no bloco script: '+_e); }
		}
		return _n;
	},

	// versao original de js_run() - ver BUG-41.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: ignora <script src>, e um erro de sintaxe interrompe os blocos
	// seguintes e sobe para o chamador.
	js_run_legacy: function(_input_string){
		// detectar e executar todos os blocos <script> (com ou sem atributos)
		var _re = /<script[^>]*>([\s\S]*?)<\/script>/gi, _m;
		while((_m = _re.exec(_input_string)) !== null){ if(_m[1]!=="") eval(_m[1]); }
	},

	// escapar texto para uso como conteudo de elemento HTML
	html_escape: function(_s){
		if(_s===null || 'undefined'==typeof(_s)) return '';
		return String(_s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
		                 .replace(/>/g,'&gt;').replace(/"/g,'&quot;')
		                 .replace(/'/g,'&#39;');
	},
	// escapar texto para uso DENTRO de atributo (inclui aspas e barra)
	attr_escape: function(_s){
		return stdlib.html_escape(_s).replace(/\//g,'&#47;');
	},

	// converter texto em JSON
	//
	// [BUG-40] json_parser()
	// ANTES: o caminho principal ja era o correto (JSON.parse), mas o fallback
	//        chamava eval() em silencio. eval nao "analisa" texto: EXECUTA.
	//        Qualquer resposta que nao fosse JSON estrito era rodada como
	//        JavaScript com todos os privilegios da pagina - num painel
	//        administrativo, com a sessao do administrador. E como o endpoint
	//        defeituoso continuava "funcionando" via eval, o defeito no servidor
	//        nunca era percebido e a divida se acumulava.
	// AGORA (etapa 1 de 2): a queda no fallback e' SEMPRE registrada em log e
	//        existe o interruptor json_relaxed. Nada muda de comportamento -
	//        o padrao continua aceitando o formato relaxado.
	// ETAPA 2 (a fazer, fora deste arquivo): com o log ativo, identificar os
	//        endpoints que caem no fallback, corrigi-los no servidor e entao
	//        trocar o padrao para json_relaxed: 0. Depois disso o eval pode sair.
	// Comportamento antigo preservado em stdlib.json_parser_legacy().
	//
	// json_relaxed: 1 = aceitar JSON malformado via eval (legado).
	//               Desligar assim que os endpoints antigos forem corrigidos.
	json_relaxed: 1,
	json_parser: function(_input_string){
		var _ret = {};
		// caminho rapido e seguro: JSON estrito
		try { _ret = JSON.parse(_input_string); }
		catch(_e1){
			// registrar SEMPRE: sem isto, o endpoint defeituoso nunca e' descoberto
			stdlib.logit('json_parser: resposta nao e JSON estrito ('+_e1+')');
			if(!stdlib.json_relaxed){ return {}; }
			// fallback legado: endpoints antigos que emitem JS relaxado
			// (chaves sem aspas, aspas simples, virgula sobrando)
			try { _ret = eval("("+_input_string+")"); }
			catch(_e2){ _ret = {}; }
		}
		if('object'!=typeof(_ret) || _ret===null) _ret = {};
		return _ret;
	},

	// versao original de json_parser() - ver BUG-40.
	// Mantida para redirecionamento em caso de regressao (endpoint que produza
	// log excessivo). ATENCAO: cai no eval() sem registrar nada.
	json_parser_legacy: function(_input_string){
		var _ret = {};
		// caminho rapido e seguro: JSON estrito
		try { _ret = JSON.parse(_input_string); }
		catch(_e1){
			// fallback legado: endpoints antigos que emitem JS relaxado
			// (chaves sem aspas, aspas simples, virgula sobrando)
			try { _ret = eval("("+_input_string+")"); }
			catch(_e2){ _ret = {}; }
		}
		if('object'!=typeof(_ret) || _ret===null) _ret = {};
		return _ret;
	},

	// Funcoes para gerenciamento de espacos e desenhos
	// Temos um espaco dado em _main_space, e um numero de objetos a distribuir neles em _obj_count,
	// podemos manter uma distancia das boradas em _border_padding, e um distanciamento
	// dos objetos em _space_padding
	// [BUG-37] space_divisor()
	// ANTES: 1) dividia por _obj_count sem verificar se e' zero - desenhar zero
	//           objetos e' estado normal (lista ainda vazia, filtro sem
	//           resultado) e produzia obj_space Infinity (ou NaN com
	//           _obj_count undefined), que seguia direto para o CSS como
	//           "width: Infinitypx": o navegador ignora e o elemento
	//           desaparece, sem erro no console;
	//        2) a chave real_space aparecia DUAS vezes no objeto de retorno
	//           (sem efeito pratico, mas dispara aviso de linter e sugere que
	//           algum campo pretendido ficou de fora - provavelmente
	//           border_space, que space_alocator publica e esta nao publicava).
	// AGORA: 1) guarda de _obj_count < 1 devolvendo a estrutura zerada;
	//        2) a duplicata virou border_space.
	// Nao tratado (decisao de layout): _obj_space pode ficar NEGATIVO quando os
	//        espacamentos somados excedem a largura disponivel.
	// Comportamento antigo preservado em stdlib.space_divisor_legacy().
	space_divisor: function(_main_space, _obj_count, _border_padding, _space_padding){
		// nada a distribuir: sem esta guarda a divisao abaixo devolve Infinity/NaN,
		// que vaza para o CSS como "width: Infinitypx"
		_obj_count = stdlib.toint(_obj_count);
		if(_obj_count < 1) return({ main_space:_main_space, real_space:0, obj_space:0,
		                            blank_space:0, border_space:0, start_value:0 });
		// Espaco livre: a esquerda, direita e entre os sockets
		var _border_space = 0;
		if(_border_padding){
			if(_border_padding < 1){
				// em porcentagem
				_border_space = (_main_space * _border_padding);
			}else{
				// em pixels
				_border_space = _border_padding;
			}
		}
		//if(_border_space < 1) _border_space = 1;

		// Largura util para desenho: 
		// - largura util total - (2 espacoes a esquerda e direita)
		var _real_space = stdlib.toint( _main_space - ( 2 * _border_space ) );
		// - espaco entre os sockets
		var _blank_space = 0;
		if(_space_padding){
			if(_space_padding < 1){
				// em porcentagem
				_blank_space = (_main_space * _space_padding);
			}else{
				// em pixels
				_blank_space = _space_padding;
			}
		}
		if(_blank_space < 1) _blank_space = 1;

		// Largura de cada socket
		// - pega a largura util menos a quantidade de espacos entre os sockets, entao divide pelo numero de sockets
		var _obj_space = ( ( _real_space - ( ( ( _blank_space * (_obj_count -1) ) ) ) ) / _obj_count );

		// Distancia esquerda da borda do espaco para sockets
		var _start_value = _border_space;

		var _ret = {
			main_space  : _main_space,
			real_space  : _real_space,
			border_space: _border_space,	// antes esta chave era real_space duplicada
			obj_space   : _obj_space,
			blank_space : _blank_space,
			start_value : _start_value,
		};
		return(_ret);
	},

	// versao original de space_divisor() - ver BUG-37.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: devolve obj_space Infinity com _obj_count zero e nao publica
	// border_space.
	space_divisor_legacy: function(_main_space, _obj_count, _border_padding, _space_padding){
		// Espaco livre: a esquerda, direita e entre os sockets
		var _border_space = 0;
		if(_border_padding){
			if(_border_padding < 1){
				// em porcentagem
				_border_space = (_main_space * _border_padding);
			}else{
				// em pixels
				_border_space = _border_padding;
			}
		}

		// Largura util para desenho
		var _real_space = stdlib.toint_legacy( _main_space - ( 2 * _border_space ) );
		// - espaco entre os sockets
		var _blank_space = 0;
		if(_space_padding){
			if(_space_padding < 1){
				// em porcentagem
				_blank_space = (_main_space * _space_padding);
			}else{
				// em pixels
				_blank_space = _space_padding;
			}
		}
		if(_blank_space < 1) _blank_space = 1;

		// Largura de cada socket
		var _obj_space = ( ( _real_space - ( ( ( _blank_space * (_obj_count -1) ) ) ) ) / _obj_count );

		// Distancia esquerda da borda do espaco para sockets
		var _start_value = _border_space;

		var _ret = {
			main_space  : _main_space,
			real_space  : _real_space,
			obj_space   : _obj_space,
			blank_space : _blank_space,
			real_space  : _real_space,
			start_value : _start_value,
		};
		return(_ret);
	},

	// [BUG-37] space_alocator()
	// ANTES: mesma divisao por zero de space_divisor() - com _obj_count zero,
	//        _real_space/_obj_count devolvia Infinity e o valor se propagava
	//        para o CSS, fazendo o elemento sumir sem nenhum aviso.
	// AGORA: guarda de _obj_count < 1 devolvendo a estrutura zerada, com os
	//        mesmos campos do retorno normal.
	// Nao tratado (decisao de layout): _obj_space pode ficar NEGATIVO quando os
	//        espacamentos somados excedem a largura disponivel.
	// Comportamento antigo preservado em stdlib.space_alocator_legacy().
	space_alocator: function(_main_space, _obj_count, _border_padding, _space_padding, _max_obj_space){
		var _margin_before = 0;
		var _margin_after = 0;
		var _blank_space = 0;
		var _obj_space = 0;
		var _start_value = 0;
		var _occupied_space = 0;
		var _total_blank_space = 0;

		// nada a distribuir: evita _real_space/_obj_count = Infinity
		_obj_count = stdlib.toint(_obj_count);
		if(_obj_count < 1) return({ main_space:_main_space, real_space:0, border_space:0,
			obj_count:0, max_obj_space:_max_obj_space, obj_space:0, blank_space:0,
			start_value:0, margin_before:0, margin_after:0,
			occupied_space:0, total_blank_space:0 });

		//stdlib.logit("STAGE 00 - _main_space="+_main_space+" _obj_count="+_obj_count+" _border_padding="+_border_padding+" _space_padding="+_space_padding+" _max_obj_space="+_max_obj_space);

		// Espaco livre: a esquerda, direita e entre os sockets
		var _border_space = 0;
		if(_border_padding){
			if(_border_padding < 1){
				// em porcentagem
				_border_space = (_main_space * _border_padding);
			}else{
				// em pixels
				_border_space = _border_padding;
			}
		}
		//stdlib.logit("STAGE 01 - _border_space="+_border_space);

		// Largura util para desenho: 
		// - largura util total - (2 espacoes a esquerda e direita)
		var _real_space = _main_space - ( 2 * _border_space );

		//stdlib.logit("STAGE 02 - _real_space="+_real_space);

		// Espaco real definido
		// Verificar se o tamanho de cada objeto e' menor que o tamanho minimo
		var _tmp_obj_space = _real_space / _obj_count;

		//stdlib.logit("STAGE 03 - _tmp_obj_space="+_tmp_obj_space);

		// Tamanho maximo especificado
		if(_max_obj_space && _tmp_obj_space > _max_obj_space){

			// Usar o tamanho maximo padronizado
			_obj_space = _max_obj_space;

			//stdlib.logit("STAGE 11 - _obj_space="+_obj_space);

			// Podemos reduzir
			// O espaco entre objetos deve ser desconsiderado
			// assim: devemos calcular o novo espaco em pixels
			// 1 - descobrir o espaco total ocupado pelos objetos
			_occupied_space = _obj_space * _obj_count;
			_total_blank_space = _real_space - _occupied_space;
			_blank_space = _total_blank_space / (_obj_count + 1);
			_start_value = _border_space + _blank_space;

			//stdlib.logit("STAGE 12 - _occupied_space="+_occupied_space+" _total_blank_space="+_total_blank_space+" _blank_space="+_blank_space+" _start_value="+_start_value);


		}else{
			// Tamanho do objeto nao pode ser satisfeito, encontrar tamanho ideal
			// Proposta do tamanho, tentativa 1
			// - Quando o espaco entre os objetos for proposto, temos
			//   que saber quanto sobrou para calcular o tamanho do objeto
			if(_space_padding){
				if(_space_padding < 1){
					// em porcentagem
					_blank_space = (_real_space * _space_padding);
				}else{
					// em pixels
					_blank_space = _space_padding;
				}
			}
			//stdlib.logit("STAGE 21 - _blank_space="+_blank_space);

			// - Espaco total em branco deve invadir o espaco
			//   real utilizavel, temos 1 espaco a mais que o numero de objetos
			_total_blank_space = (_obj_count + 1) * _blank_space;
			//stdlib.logit("STAGE 22 - _total_blank_space="+_total_blank_space);

			// - O que sobrou do espaco util e' o espaco que podemos usar
			//   para tentar objeter o tamanho do objeto
			_occupied_space = _real_space - _total_blank_space;
			//stdlib.logit("STAGE 23 - _occupied_space="+_occupied_space);

			// - Agora podemos calcular o tamanho do objto
			_obj_space = _occupied_space / _obj_count;
			//stdlib.logit("STAGE 24 - _obj_space="+_obj_space);

			// Inicio dos desenhos no espaco
			_start_value = _border_space + _blank_space;

		}

		// Margem entre o inicio do espaco utilizavel (real) e o primeiro objeto
		_margin_before = _blank_space;
		_margin_after = _blank_space;

		var _ret = {
			main_space        : _main_space,
			real_space        : _real_space,
			border_space      : _border_space,
			obj_count         : _obj_count,
			max_obj_space     : _max_obj_space,

			obj_space         : _obj_space,
			blank_space       : _blank_space,

			start_value       : _start_value,
			margin_before     : _margin_before,
			margin_after      : _margin_after,

			occupied_space    : _occupied_space,
			total_blank_space : _total_blank_space

		};
		return(_ret);
	},

	// versao original de space_alocator() - ver BUG-37.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: devolve obj_space Infinity com _obj_count zero.
	space_alocator_legacy: function(_main_space, _obj_count, _border_padding, _space_padding, _max_obj_space){
		var _margin_before = 0;
		var _margin_after = 0;
		var _blank_space = 0;
		var _obj_space = 0;
		var _start_value = 0;
		var _occupied_space = 0;
		var _total_blank_space = 0;

		// Espaco livre: a esquerda, direita e entre os sockets
		var _border_space = 0;
		if(_border_padding){
			if(_border_padding < 1){
				// em porcentagem
				_border_space = (_main_space * _border_padding);
			}else{
				// em pixels
				_border_space = _border_padding;
			}
		}

		// Largura util para desenho
		var _real_space = _main_space - ( 2 * _border_space );

		// Verificar se o tamanho de cada objeto e' menor que o tamanho minimo
		var _tmp_obj_space = _real_space / _obj_count;

		// Tamanho maximo especificado
		if(_max_obj_space && _tmp_obj_space > _max_obj_space){
			// Usar o tamanho maximo padronizado
			_obj_space = _max_obj_space;
			_occupied_space = _obj_space * _obj_count;
			_total_blank_space = _real_space - _occupied_space;
			_blank_space = _total_blank_space / (_obj_count + 1);
			_start_value = _border_space + _blank_space;
		}else{
			// Tamanho do objeto nao pode ser satisfeito, encontrar tamanho ideal
			if(_space_padding){
				if(_space_padding < 1){
					// em porcentagem
					_blank_space = (_real_space * _space_padding);
				}else{
					// em pixels
					_blank_space = _space_padding;
				}
			}
			_total_blank_space = (_obj_count + 1) * _blank_space;
			_occupied_space = _real_space - _total_blank_space;
			_obj_space = _occupied_space / _obj_count;
			_start_value = _border_space + _blank_space;
		}

		// Margem entre o inicio do espaco utilizavel (real) e o primeiro objeto
		_margin_before = _blank_space;
		_margin_after = _blank_space;

		var _ret = {
			main_space        : _main_space,
			real_space        : _real_space,
			border_space      : _border_space,
			obj_count         : _obj_count,
			max_obj_space     : _max_obj_space,

			obj_space         : _obj_space,
			blank_space       : _blank_space,

			start_value       : _start_value,
			margin_before     : _margin_before,
			margin_after      : _margin_after,

			occupied_space    : _occupied_space,
			total_blank_space : _total_blank_space

		};
		return(_ret);
	}




};

// aliases
	// [BUG-42] 'N' e' o apelido curto historico de stdlib.
	// Antes o arquivo comecava com "N = stdlib = {...}" (globais implicitas);
	// agora stdlib e' declarado com var e o apelido e' criado aqui.
	var N = stdlib;
	// publicar explicitamente no objeto global (garante acesso mesmo se este
	// arquivo vier a ser embrulhado em funcao/modulo no futuro)
	if('undefined'!=typeof(window)){ window.stdlib = stdlib; window.N = stdlib; }

	stdlib.microtime = stdlib.utime;
	stdlib.xid = stdlib.importxid;

	// [BUG-41] nome antigo, mesma implementacao (era funcao duplicada)
	stdlib.eval_script = stdlib.js_run;

