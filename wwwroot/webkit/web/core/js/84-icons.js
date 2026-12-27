/*

	Resolvedor de icones por nome

	Um icone e' pedido pelo nome simples, com prefixo opcional de familia:

		"lu:save"   -> /web/assets/lucide/save.svg      (Lucide, SVG)
		"sm:add"    -> /web/assets/smallicons/add.png   (16x16, PNG)
		"bi:add"    -> /web/assets/bigicons/add.png     (64x64, PNG)
		"os:linux"  -> /web/assets/os/linux.svg         (sistemas operacionais, SVG)
		"add"       -> familia padrao do componente (normalmente "sm")

	Formas legadas continuam aceitas e sao convertidas: "sm-add", "bi-add",
	"micon-add" (e o prefixo de componente "sm-", "bi-", "micon-").

	Nomes que nao batem com o arquivo sao resolvidos pelo mapa de aliases
	(85-icons_alias.js, gerado por core/webkit/icons-alias.php).

	Em vez de um CSS gigante com uma regra por icone, a regra CSS de cada icone
	e' criada sob demanda, na primeira vez que ele e' usado, numa folha <style>
	propria. O widget so troca  'sm-'+icone  por  stdlib.icon_class(icone, prefixo).

	API:
		stdlib.icon_class(nome, prefixo_padrao, mascara, reserva) -> "ic-lu ic-lu-save" ('' se invalido)
		                                                   reserva: icone usado se o arquivo nao existir (404)
		stdlib.icon_url(nome, prefixo_padrao)             -> "/web/assets/lucide/save.svg" ('' se invalido)
		stdlib.icon_parse(nome, prefixo_padrao)           -> {fam, name, url} ou false
		stdlib.icon_family(prefixo, {path, ext, size})    -> registra/altera uma familia

	mascara=true (so faz sentido em elemento que contem apenas o icone): o SVG
	vira mascara e o icone assume a cor do texto (color), ideal para Lucide.

*/

	var stdlib_icon = {
		// familias: prefixo => pasta, extensao padrao, tamanho (background-size, so p/ vetores)
		families: {
			sm:  {path: '/web/assets/smallicons/', ext: 'png'},
			bi:  {path: '/web/assets/bigicons/',   ext: 'png'},
			mi:  {path: '/web/assets/micons/',     ext: 'png'},
			hi:  {path: '/web/assets/halficons/',  ext: 'png'},
			net: {path: '/web/assets/neticons/',   ext: 'png'},
			lu:  {path: '/web/assets/lucide/',     ext: 'svg', size: 16},
			os:  {path: '/web/assets/os/',         ext: 'svg', size: 16}
		},

		// prefixos de classe legados => familia
		legacy: {'sm-': 'sm', 'bi-': 'bi', 'micon-': 'mi'},

		// aliases por familia (preenchido por 85-icons_alias.js)
		alias: {},

		// familia padrao quando nenhuma e' informada
		default_prefix: 'sm',

		// controle das regras ja criadas
		rules: {},
		sheet: null
	};

	// normalizar prefixo de componente: "lu", "lu:", "sm-", "micon-" => familia
	function stdlib_icon_prefix(_prefix){
		if('string'!=typeof(_prefix) || _prefix=='') return stdlib_icon.default_prefix;
		var _p = _prefix;
		if('string'==typeof(stdlib_icon.legacy[_p])) return stdlib_icon.legacy[_p];
		_p = _p.replace(/[:\-]+$/, '');
		if('object'==typeof(stdlib_icon.families[_p])) return _p;
		return stdlib_icon.default_prefix;
	}

	// interpretar nome => {fam, name, url}
	function stdlib_icon_parse(_name, _prefix){
		if('string'!=typeof(_name)) return false;
		// so a 1a palavra e' o icone ("alert bg-blink" -> "alert")
		var _n = _name.replace(/^\s+|\s+$/g, '').split(/\s+/)[0];
		if(_n=='') return false;
		var _fam = '';

		// "fam:nome"
		var _pos = _n.indexOf(':');
		if(_pos > 0){
			_fam = _n.substr(0, _pos);
			_n = _n.substr(_pos+1);
			if('object'!=typeof(stdlib_icon.families[_fam])) return false;
		}else{
			// classe legada "sm-nome", "bi-nome", "micon-nome"
			for(var _lp in stdlib_icon.legacy){
				if(_n.substr(0, _lp.length)==_lp){
					_fam = stdlib_icon.legacy[_lp];
					_n = _n.substr(_lp.length);
					break;
				}
			}
			if(_fam=='') _fam = stdlib_icon_prefix(_prefix);
		}
		if(_n=='') return false;

		var _f = stdlib_icon.families[_fam];
		var _file = _n;
		var _url = '';

		// alias: nome de arquivo da familia ou caminho absoluto
		var _amap = stdlib_icon.alias[_fam];
		if(_amap && Object.prototype.hasOwnProperty.call(_amap, _n)) _file = _amap[_n];

		if(_file.charAt(0)=='/'){
			_url = _file;
		}else if(/\.(png|gif|svg|jpg|jpeg|webp)$/i.test(_file)){
			_url = _f.path + _file;
		}else{
			_url = _f.path + _file + '.' + _f.ext;
		}
		return {fam: _fam, name: _n, url: _url};
	}

	// url do icone ('' se invalido)
	function stdlib_icon_url(_name, _prefix){
		var _i = stdlib_icon_parse(_name, _prefix);
		return(_i ? _i.url : '');
	}

	// inserir regra na folha de icones (criada na primeira chamada)
	// retorna o CSSRule (ou o ja existente), false em erro
	function stdlib_icon_rule(_key, _rule){
		if(stdlib_icon.rules[_key]) return stdlib_icon.rules[_key];
		if(!stdlib_icon.sheet){
			var _st = document.createElement('style');
			_st.id = 'stdlib_icon_sheet';
			(document.head || document.getElementsByTagName('head')[0] || document.documentElement).appendChild(_st);
			stdlib_icon.sheet = _st.sheet;
		}
		var _idx;
		try{
			_idx = stdlib_icon.sheet.insertRule(_rule, stdlib_icon.sheet.cssRules.length);
		}catch(e){
			return false;
		}
		stdlib_icon.rules[_key] = stdlib_icon.sheet.cssRules[_idx];
		return stdlib_icon.rules[_key];
	}

	// icone reserva: se o arquivo do icone nao carregar (404), a regra passa a
	// usar o icone reserva. Substitui o antigo truque de duas classes
	// ("sm-tab sm-<id>"), que dependia de a classe do icone nao existir.
	function stdlib_icon_fallback(_rule, _url, _fallback, _prefix, _mask){
		if(!_rule || !_rule.style || 'function'!=typeof(Image)) return;
		var _furl = stdlib_icon_url(_fallback, _prefix);
		if(_furl=='' || _furl==_url) return;
		var _img = new Image();
		_img.onerror = function(){
			var _v = 'url("' + _furl.replace(/["\\]/g, '') + '")';
			if(_mask){
				_rule.style.setProperty('-webkit-mask-image', _v);
				_rule.style.setProperty('mask-image', _v);
			}else{
				_rule.style.setProperty('background-image', _v);
			}
		};
		_img.src = _url;
	}

	// classe(s) css do icone, criando a regra sob demanda ('' se invalido)
	// _fallback: nome do icone reserva caso o arquivo nao exista
	function stdlib_icon_class(_name, _prefix, _mask, _fallback){
		// "alert bg-blink": 1a palavra e' o icone, as demais sao classes extras
		// repassadas como estao (era assim com 'sm-'+icone)
		if('string'==typeof(_name) && /\s/.test(_name.replace(/^\s+|\s+$/g, ''))){
			var _parts = _name.replace(/^\s+|\s+$/g, '').split(/\s+/);
			var _first = stdlib_icon_class(_parts.shift(), _prefix, _mask, _fallback);
			return (_first=='' ? '' : _first + ' ') + _parts.join(' ');
		}
		var _i = stdlib_icon_parse(_name, _prefix);
		if(!_i){
			if('string'==typeof(_fallback) && _fallback!='') return stdlib_icon_class(_fallback, _prefix, _mask);
			return '';
		}
		var _f = stdlib_icon.families[_i.fam];
		var _cls = 'ic-' + _i.fam + '-' + _i.name.replace(/[^A-Za-z0-9_\-]/g, '_') + (_mask ? '-m' : '');
		var _base = 'ic-' + _i.fam;
		var _url = 'url("' + _i.url.replace(/["\\]/g, '') + '")';
		var _isnew = !stdlib_icon.rules[_cls];
		var _rule;

		// regra da familia (tamanho dos vetores)
		if(_f.size) stdlib_icon_rule(_base, '.' + _base + '{background-size:' + _f.size + 'px ' + _f.size + 'px;}');

		if(_mask){
			stdlib_icon_rule('ic-mask', '.ic-mask{background-image:none !important;background-color:currentColor;'
				+ '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;'
				+ '-webkit-mask-position:center;mask-position:center;'
				+ '-webkit-mask-size:contain;mask-size:contain;}');
			_rule = stdlib_icon_rule(_cls, '.' + _cls + '{-webkit-mask-image:' + _url + ';mask-image:' + _url + ';}');
		}else{
			_rule = stdlib_icon_rule(_cls, '.' + _cls + '{background-image:' + _url + ';}');
		}
		if(_isnew && 'string'==typeof(_fallback) && _fallback!='') stdlib_icon_fallback(_rule, _i.url, _fallback, _prefix, _mask);
		return _base + (_mask ? ' ic-mask ' : ' ') + _cls;
	}

	// registrar/alterar familia: stdlib.icon_family('fa', {path:'/web/assets/fa/', ext:'svg', size:16})
	function stdlib_icon_family(_prefix, _cfg){
		if('string'!=typeof(_prefix) || !/^[a-z][a-z0-9]*$/.test(_prefix)) return false;
		if('object'!=typeof(_cfg) || !_cfg || 'string'!=typeof(_cfg.path)) return false;
		stdlib_icon.families[_prefix] = {path: _cfg.path, ext: (_cfg.ext ? _cfg.ext : 'png'), size: (_cfg.size ? _cfg.size : 0)};
		return true;
	}

	// atalhos no stdlib
	stdlib.icon_class = stdlib_icon_class;
	stdlib.icon_url = stdlib_icon_url;
	stdlib.icon_parse = stdlib_icon_parse;
	stdlib.icon_prefix = stdlib_icon_prefix;
	stdlib.icon_family = stdlib_icon_family;
