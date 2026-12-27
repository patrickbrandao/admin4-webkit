

// contador para gerar ids unicos quando o sid nao e' informado
var fieldset_autoid = 0;

// criar fieldset
// - fieldset('id_da_div', {icon, label, html, ...})
// - fieldset({domid: 'id_da_div', icon, label, html, ...})
// retorna o _nid; os elementos gerados tem os ids:
//   fd_<nid>_fd, fd_<nid>_icon, fd_<nid>_label e fd_<nid>_console
function fieldset(_sid, _input){
	if('object'==typeof(_sid)){ _input = _sid; fieldset_autoid++; _sid = 'fd_'+stdlib.utime()+'_'+fieldset_autoid; }

	// propriedades
	_input = fildset_properties(_sid, _input);

	// construir html fieldset
	var _html = '<fieldset id="'+_input.fd_id+'" ';
	_html += 'style="height: '+(_input.height?stdlib.parse_style_size(_input.height):'auto');
	_html += '; width: '+(_input.width?stdlib.parse_style_size(_input.width):'auto')+';">';
	
	// legenda com icone e label
	_html += '<legend>';
	_html += '<span class="uform_legend_icon '+stdlib.icon_class(_input.icon, _input.icon_prefix)+'" id="'+_input.icon_id+'"></span> ';
	_html += '<span class="uform_legend_text" id="'+_input.label_id+'">'+_input.label+'</span> ';
	_html += '</legend>';
	
	// conteudo
	_html += '<div style="display: block; overflow: hidden; height: auto; width: auto;" id="'+_input.console_id+'">';
	_html += _input.html;
	_html += '</div>';


	_html += '</fieldset>';
	
	// instalar
	var _installed = stdlib.set_html(_input.domid, _html);
	
	// aplicar estilos diversos
	stdlib.style(_input.fd_id, _input.style);
	stdlib.style(_input.console_id, _input.cstyle);

	// conteudo no DOM: avisar
	if(_installed && 'function'==typeof(_input.onload)) _input.onload(_input.nid);

	return(_input.nid);
}


function fildset_properties(_sid, _joinobj){
		var _fd_obj = {
			// identificacao do fieldset
			sid: '',					// identificador - string
			nid: 0,						// identificador numerico
	
			// metodo de carregamento
			domid: '',					// nome id da tag que receberá todo o obojeto tab
			fd_id: false,				// dom da tag fieldset
			icon_id: false,				// dom da tag icone
			label_id: false,			// dom do label
			console_id: false,			// dom da tag conteudo
	
			// legenda
			icon: '',					// icone: "add", "lu:save" ou "sm-add"
			icon_prefix: 'sm',			// familia padrao do icone (sm, lu, bi...)
			label: '',					// label
	
			// html do conteudo
			html: '',
			
			// captura de eventos
			onload: false,				// function(_nid) executada quando o conteudo do fieldset for instalado no DOM
	
			// estilos aplicados pelo javascript
			style: {},					// estilo do fieldset
			cstyle: {},					// estilo do console interno
			
	
			// dimensoes em pixels ou porcentagem height: auto; width: 99%;
			width: false,				// largura
			height: false				// altura, false=automatico

		};
		// importar propriedades do parametro
		for(var _kx in _joinobj) _fd_obj[_kx]=_joinobj[_kx];

		// usar sid como dom padrao
		_fd_obj.sid = _sid;
		_fd_obj.nid = stdlib.str2number(_sid);
		if('string'!=typeof(_fd_obj.domid)||_fd_obj.domid=='') _fd_obj.domid = _sid;

		_fd_obj.fd_id = "fd_"+_fd_obj.nid+"_fd";
		_fd_obj.icon_id = "fd_"+_fd_obj.nid+"_icon";
		_fd_obj.label_id = "fd_"+_fd_obj.nid+"_label";
		_fd_obj.console_id = "fd_"+_fd_obj.nid+"_console";

		// traducao automatica da legenda
		if(_fd_obj.label) _fd_obj.label = jlang_detect(_fd_obj.label);

		return(_fd_obj);
}

