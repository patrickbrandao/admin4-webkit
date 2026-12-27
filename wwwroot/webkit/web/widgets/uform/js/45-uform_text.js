/*
	uform_text - subcomponente de texto/instrucao/rotulo gerenciavel por ID
	Usado isoladamente ou dentro de uform (tipos: label, hint, static, info).
*/

	// construir objeto de texto/dica
	function uform_text(_sid, _config){
		var _txt = uform_text_properties(_sid, _config);
		var _nid = _txt.nid;

		// limpar caso atual esteja em uso
		uform_text_clean(_nid);

		// criar container dentro de parent se solicitado
		if(_txt.parent!='' && _txt.domid!='') uform_ensure_dom(_txt.parent, _txt.domid);

		// domid precisa existir
		if(_txt.domid=='') return(-1);
		if(!stdlib.getdom(_txt.domid)) return(-2);

		// exportar objeto
		uform_text_list[_nid] = _txt;

		// construir HTML
		uform_text_build(_nid);

		return(_nid);
	}

	// propriedades de um objeto uform_text
	function uform_text_properties(_sid, _config){
		var _txt = {
			sid: '',
			nid: 0,
			domid: false,
			parent: '',
			control_id: '',

			style: 'me',			// me, web, xmim, minui, minui-light, minui-dark
			variant: '',			// '', hint, muted, mono, pill
			label: '',				// texto exibido (aceita tambem value ou text)
			value: '',
			text: '',
			description: '',		// tooltip (title)
			icon: '',				// icone opcional
			icon_prefix: '',		// familia padrao do icone
			icon_mask: null,		// null = mascara automatica para Lucide no minui
			onclick: false
		};

		if('object'==typeof(_config)){
			for(var _kx in _config) _txt[_kx] = _config[_kx];
		}else if('string'==typeof(_config)){
			_txt.label = _config;
		}

		_txt.sid = _sid;
		_txt.nid = stdlib.str2number(_sid);
		if(!_txt.domid) _txt.domid = _sid;
		_txt.parent = ('string'==typeof(_txt.parent) ? stdlib.trim(_txt.parent) : '');
		_txt.control_id = _sid + '_text';
		_txt.variant = ('string'==typeof(_txt.variant) ? stdlib.strtolower(stdlib.trim(_txt.variant)) : '');

		// normalizar texto a partir de text / label / value
		var _val = '';
		if('string'==typeof(_txt.text) && _txt.text!='') _val = _txt.text;
		else if('string'==typeof(_txt.label) && _txt.label!='') _val = _txt.label;
		else if('string'==typeof(_txt.value) && _txt.value!='') _val = _txt.value;
		else if('number'==typeof(_txt.value)) _val = '' + _txt.value;

		_val = jlang_detect(_val);
		_txt.value = _val;
		_txt.label = _val;
		_txt.description = jlang_detect(('string'==typeof(_txt.description) ? _txt.description : ''));

		if('string'!=typeof(_txt.icon)) _txt.icon = '';
		if('string'!=typeof(_txt.icon_prefix) || _txt.icon_prefix==''){
			_txt.icon_prefix = (uform_is_minui(_txt.style) ? 'lu' : 'sm');
		}
		if('function'!=typeof(_txt.onclick)) _txt.onclick = false;

		return(_txt);
	}

	// montar HTML no DOM
	function uform_text_build(_nid){
		if('object'!=typeof(uform_text_list[_nid])) return false;
		var _t = uform_text_list[_nid];
		var _is_minui = uform_is_minui(_t.style);

		var _cls = 'uform_text ' + uform_style_class('uform_text', _t.style);
		if(_t.variant!='') _cls += ' uform_text_var_' + _t.variant;
		if(_t.onclick) _cls += ' uform_text_clickable';
		stdlib.css(_t.domid, _cls);

		var _html = '';
		var _click = (_t.onclick ? ' onclick="uform_text_click('+_nid+');"' : '');
		var _title = (_t.description!='' ? ' title="'+stdlib.htmlentities(_t.description)+'"' : '');

		_html += '<span id="'+_t.control_id+'" class="uform_text_inner"'+_click+_title+'>';
		if(_t.icon!=''){
			var _use_mask = false;
			if(_t.icon_mask === true){
				_use_mask = true;
			}else if(_t.icon_mask !== false && _is_minui){
				var _ip = stdlib.icon_parse(_t.icon, _t.icon_prefix);
				if(_ip && _ip.fam == 'lu') _use_mask = true;
			}
			_html += '<span class="uform_text_icon '+stdlib.icon_class(_t.icon, _t.icon_prefix, _use_mask)+'"></span>';
		}
		_html += '<span class="uform_text_label">'+_t.value+'</span>';
		_html += '</span>';

		stdlib.set_html(_t.domid, _html);
		return true;
	}

	// clique opcional no texto
	function uform_text_click(_nid){
		if('object'!=typeof(uform_text_list[_nid])) return false;
		if('function'==typeof(uform_text_list[_nid].onclick)){
			return uform_text_list[_nid].onclick(_nid, uform_text_list[_nid].value, uform_text_list[_nid]);
		}
		return false;
	}

	// obter valor atual
	function uform_text_get(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_text_list[_nid])) return '';
		return uform_text_list[_nid].value;
	}

	// alterar texto em tempo de execucao
	function uform_text_set(_xid, _value){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_text_list[_nid])) return false;
		var _v = ('undefined'==typeof(_value) || _value===null ? '' : '' + _value);
		_v = jlang_detect(_v);
		uform_text_list[_nid].value = _v;
		uform_text_list[_nid].label = _v;
		uform_text_list[_nid].text = _v;
		uform_text_build(_nid);
		return true;
	}

	// recarregar com novas propriedades
	function uform_text_reload(_xid, _obj){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_text_list[_nid])) return false;
		if('object'!=typeof(_obj)) return false;
		var _sid = uform_text_list[_nid].sid;
		var _new = stdlib.objcopy(uform_text_list[_nid]);
		for(var _kx in _obj) _new[_kx] = _obj[_kx];
		uform_text_list[_nid] = uform_text_properties(_sid, _new);
		uform_text_build(_nid);
		return true;
	}

	// obter propriedade
	function uform_text_var(_xid, _prop){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_text_list[_nid])) return false;
		if('undefined'==typeof(uform_text_list[_nid][_prop])) return false;
		return uform_text_list[_nid][_prop];
	}

	// objeto para o barramento cm_*
	function uform_text_component_get(_nid){
		if('object'==typeof(uform_text_list[_nid])) return uform_text_list[_nid];
		return false;
	}

	// destruir componente
	function uform_text_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_text_list[_nid])) return false;
		if(stdlib.getdom(uform_text_list[_nid].domid)) stdlib.set_html(uform_text_list[_nid].domid, '');
		uform_text_list[_nid] = false;
		uform_text_cleanup();
		return true;
	}

	function uform_text_clean(_nid){
		if('undefined'!=typeof(uform_text_list[_nid])) uform_text_list[_nid] = false;
	}

	function uform_text_cleanup(){
		if(!stdlib.objcountobj(uform_text_list)) uform_text_list = {};
	}

	// registrar no barramento de componentes
	cm_register_object_callback('uform_text', uform_text_component_get);
	cm_register_clean_callback('uform_text', uform_text_clean);
	cm_register_cleanup_callback('uform_text', uform_text_cleanup);
