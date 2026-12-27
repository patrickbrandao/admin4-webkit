/*
	Helpers de tema MinUI e criacao automatica de container para uform e subcomponentes
*/

	// verificar se o estilo pertence a familia MinUI
	function uform_is_minui(_style){
		return(_style=='minui' || _style=='minui-light' || _style=='minui-dark');
	}

	// montar classes CSS de tema para qualquer subcomponente do uform
	function uform_style_class(_base, _style){
		switch(_style){
			case 'minui': return _base + '_minui';
			case 'minui-light': return _base + '_minui minui_light';
			case 'minui-dark': return _base + '_minui minui_dark';
			default: return _base + '_' + _style;
		}
	}

	// detectar tema claro/escuro efetivo de um elemento (usado por popups anexados ao body)
	function uform_minui_theme_of(_domid, _style){
		if(_style == 'minui-dark') return 'minui_dark';
		if(_style == 'minui-light') return 'minui_light';
		var _el = stdlib.getdom(_domid);
		while(_el && _el.nodeType === 1){
			var _cn = ' ' + (_el.className || '') + ' ';
			if(_cn.indexOf(' minui_dark ') >= 0 || _cn.indexOf(' wide_style_sblack ') >= 0 || _cn.indexOf(' wide_style_xblack ') >= 0){
				return 'minui_dark';
			}
			if(_cn.indexOf(' minui_light ') >= 0 || _cn.indexOf(' wide_style_swhite ') >= 0 || _cn.indexOf(' wide_style_xwhite ') >= 0){
				return 'minui_light';
			}
			_el = _el.parentNode;
		}
		return 'minui_light';
	}

	// criar container dentro de _parent caso _domid ainda nao exista
	function uform_ensure_dom(_parent, _domid, _css){
		if(!_domid || stdlib.getdom(_domid)) return stdlib.getdom(_domid);
		if('string'!=typeof(_parent) || _parent=='') return false;
		var _p = stdlib.getdom(_parent);
		if(!_p) return false;
		var _div = document.createElement('div');
		_div.setAttribute('id', _domid);
		if('string'==typeof(_css) && _css!='') _div.setAttribute('class', _css);
		_p.appendChild(_div);
		return _div;
	}
