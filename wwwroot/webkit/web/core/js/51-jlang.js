/* suporte a tradução de strings/frases */

// catalogo
lang = {};
lang.dict = 'ptbr';

// catalog portugues-brasileiro
lang.ptbr = {};
lang.ptpt = {};
lang.enus = {};

//@start-escape
	lang.ptbr.default = "Padrão";
	lang.ptbr.ok = "OK";
	lang.ptbr.error = "Erro";
	lang.ptbr.confirm = "Confirmar";
	lang.ptbr._confirm = "Confirmar"; // nome antigo da chave, mantido por compatibilidade
	lang.ptbr.cancel = "Cancelar";
	lang.ptbr.loading = "Carregando";
	lang.ptbr.notexist = "Não existe";
	lang.ptbr.notfound = "Não encontrado";
	lang.ptbr.needlogin = "Autentique-se por favor";
	lang.ptbr.accessdenied = "Acesso negado";
	lang.ptbr.accessaccept = "Acesso permitido";
	lang.ptbr.wait = "Aguarde";
	lang.ptbr.waitlogin = "Aguarde, autenticando";
	lang.ptbr.send = "Enviar";
	lang.ptbr.servererror = "Erro do servidor";
	lang.ptbr.auth = 'Autenticação';
	lang.ptbr.welcome = 'Bem vindo';
	lang.ptbr.authreturn = "Autenticação retornou";
	lang.ptbr.autherror = "Erro durante autenticação";
	lang.ptbr.accesslevel = "Nível de acesso";
	lang.ptbr.username = "Nome de usuário";
	lang.ptbr.password = "Senha";
	lang.ptbr.name = "Nome";

	lang.ptbr.list_notfound = "Nenhum registro encontrado";
	lang.ptbr.list_notcontent = "Nenhum registro para exibir";
	
	lang.ptbr.new_window = "Nova janela";
	lang.ptbr.unamed_tab = "Nova guia";

	lang.ptbr.yes = "Sim";
	lang.ptbr.no = "Não";
	lang.ptbr.yes_rec = "Sim (recomendado)";
	lang.ptbr.no_rec = "Não (recomendado)";
	lang.ptbr.yes_norec = "Sim (não recomendado)";
	lang.ptbr.no_norec = "Não (não recomendado)";


// CALENDARIO ----------------------------------------------------
	lang.ptbr.hours = "Horas";

	lang.ptbr.sunday = "Domingo";
	lang.ptbr.monday = "Segunda";
	lang.ptbr.tuesday = "Terça";
	lang.ptbr.wednesday = "Quarta";
	lang.ptbr.thursday = "Quinta";
	lang.ptbr.friday = "Sexta";
	lang.ptbr.saturday = "Sábado";
	lang.ptbr.holiday = "Feriado";

	lang.ptbr._sunday = "Dom";
	lang.ptbr._monday = "Seg";
	lang.ptbr._tuesday = "Ter";
	lang.ptbr._wednesday = "Qua";
	lang.ptbr._thursday = "Qui";
	lang.ptbr._friday = "Sex";
	lang.ptbr._saturday = "Sab";
	lang.ptbr._holiday = "Fer";

	// meses
	lang.ptbr.january = "Janeiro";
	lang.ptbr.february = "Fevereiro";
	lang.ptbr.march = "Março";
	lang.ptbr.april = "Abril";
	lang.ptbr.may = "Maio";
	lang.ptbr.june = "Junho";
	lang.ptbr.july = "Julho";
	lang.ptbr.august = "Agosto";
	lang.ptbr.september = "Setembro";
	lang.ptbr.october = "Outubro";
	lang.ptbr.november = "Novembro";
	lang.ptbr.december = "Dezembro";

	lang.ptbr._january = "Jan";
	lang.ptbr._february = "Fev";
	lang.ptbr._march = "Mar";
	lang.ptbr._april = "Abr";
	lang.ptbr._may = "Mai";
	lang.ptbr._june = "Jun";
	lang.ptbr._july = "Jul";
	lang.ptbr._august = "Ago";
	lang.ptbr._september = "Set";
	lang.ptbr._october = "Out";
	lang.ptbr._november = "Nov";
	lang.ptbr._december = "Dez";



//@end-escape


	// retorna string traduzida pelo dicionario
	function jlang(_label, _dict){
		if('undefined'==typeof(_dict)) _dict = lang.dict;
		if('object'!=typeof(lang)) return(_label);
		if('object'!=typeof(lang[_dict])) return(_label);
		if('undefined'==typeof(lang[_dict][_label])) return(_label);
		return(lang[_dict][_label]);
	}
	translate = language = jlan = jlang;

	// traducao multipla
	function jlangs(_words, _dict){
		if('undefined'==typeof(_dict)) _dict = lang.dict;
		if('object'!=typeof(lang)) return(_words); // sem objeto de linguagens
		if('object'!=typeof(lang[_dict])) return(_words); // sem objeto do idioma
		
		// quebrar frase
		var _a = stdlib.explode(' ', _words);
		var _r = '';
		for(var _k in _a){
			var _w = _a[_k];
			var _c = stdlib.substr(_w, 0, 1);
			if((_c=='$'||_c=='#') && 'undefined'!=typeof(lang[_dict][_w])) _w = lang[_dict][_w];
			_r = _r + ' ' + _w;
		}
		return stdlib.trim(_r);
	}

	// setar traducao direto no texto do DOMID
	function jlang_put(_domid, _label, _prestr, _posstr){
		var _dom = document.getElementById(_domid);
		if(!_dom) return;
		var _str = jlang(_label);
		if('undefined'!=typeof(_prestr)) _str = _prestr + _str;
		if('undefined'!=typeof(_posstr)) _str = _str + _posstr;
		_dom.innerHTML = _str;
	}

	// detectar necessidade de traducao automatica
	function jlang_detect(_str){
		if('string'==typeof(_str)) if(_str.substr(0,1)=='$') _str = jlang(_str.substr(1));
		return(_str);
	}

	// determinar qual label sera traduzido e inserido no DOM baseado no valor
	function jlang_list(_domid, _value, _list, _prestr, _posstr){
		_value = stdlib.toint(_value);
		var _label = _value;
		if('undefined'!=_list[_value]) _label = _list[_value];
		jlang_put(_domid, _label, _prestr, _posstr);
	}








