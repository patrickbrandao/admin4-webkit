

/* formato de campos filhos do uform */
	function uform_field_properties(_nid, _sid, _idx, _config){

		//stdlib.debug("INIT FP idx="+_idx+" join="+stdlib.debugobj(_config), true);
		/*
			tipo de campo
			hidden
				hidden
				hidde
				hidde
				hide
				h

			tipos input:
				(COPIADO DE VLIB.JS, EDITAR LA PARA NAO ZONEAR O CODIGO)
					text: textbox comum
					fullname: nome com pelo menos duas palavras
					oneword: palavra continua sem espaco entre letras
					password: campo de senha
					url: campo para url
					email: campo para e-mail
					twitter: endereco de login twitter
					login: (username + email)
					username: campo para nome de usuario

					fqdn: [domainname] nome de dominio DNS ou nome de host completo

					ipv4: [ip inet] endereco IPv4
					ipv6: [ip6 inet6 six] endereco IPv6
					net4: [net prefix prefix4] prefixo de rede IPv4
					net6: [prefix6] prefixo de rede IPv6
					ipv4hn: [ipn] endereco IPv4 ou prefixo de rede IPv4
					ipv6hn: [ip6n ipn6 ipnv6] endereco IPv6 ou prefixo de rede IPv6
					
					ip46: [ip64 ipv4ipv6 ipv6ipv4] endereco IPv4 ou endereco IPv6
					net46: [net64 ipn64] prefixo IPv4 ou prefixo IPv6

					host4: [host] endereco IPv4 ou FQDN
					host6: endereco IPv6 ou FQDN
					host46: endereco IPv4, endereco IPv6 ou FQDN

					ipv46hn: endereço ou prefixo, IPv4 ou IPv6

					mac: [macaddress mac-address] endereco MAC

					number: apenas numero
					float: numero com ponto flutuante
					money: valor monetario
					checked: valida apenas se o checkbox for marcado
					unchecked: valida apenas se o checkbox estiver desmarcado

					time: tipo tempo convertido em segundos

					date: [data calendar] texto com picker de calendario

					color: selecao de cor html

			tipo select:
				select
			
			tipo rating:
				rating
	
			tipo radio:
				radio
				
			tipo checkbox
				check
				checkbox

			tipo checklist
				checklist
				list
				
			tipo slider
				slider
				slide
				sldr
				sld
				
			tipo ubuttons
				submit
				button/btn
			
			tipo jwtable
				wtable
				jwtable
				week
				weektable
				crontab
				cron
		
		*/
		var _frmp = {
			type: 'text',
			comp: 'input',
			style: uform_list[_nid].style,
			value: '',
			
			// div de instalacao da DIV
			domid: '',
			zone: '',							// zona no layout do uform (ex no composer: 'body' ou 'foot')
			push: '',							// posicionamento na barra (ex: 'right' insere espacador flex antes)
	
			// propriedades de botao submit
			icon_normal: '',					// icone normal, aguardando click do usuario
			icon_save: '',						// icone para informar necessidade de salvar
			icon_wait: 'gif-wait-borderless',	// icone para informar data-set em andamento
			icon_err: 'alert',					// icone para informar erro no formulario ou dataset
			/*	status do icone
					0=normal (icone do botao)
					1=save, necessita ser salvo, dados foram alterados
					2=wait, salvando remotamente
					3=err, erro no dataset */
			istatus: 0,

			// flag para sinalizar se o componente ja foi iniciado no formulario
			_started: 0,
			onstarted: false
		};

		// copiar parametros do programador
		if('object'==typeof(_config))
			for(var _kx in _config)
				_frmp[_kx]=_config[_kx];
			//-
		//-

		// apelidos de tipos e tipos com componentes especificos
		// - Tipo padrao
		_frmp.comp = 'input';
		// - tipo personalizado? se for nao resolver na vlib
		var _ptype = 0; 
		switch(_frmp.type){
			case 'textarea': _frmp.comp = 'input'; break;

			case 'hiden': case 'hidde': case 'hidd': case 'hide': case 'h': case 'hidden':
				_ptype = 1;
				_frmp.type='hidden';
				_frmp.comp = 'hidden';
				break;

			case 'jwtable': case 'wtable': case 'week': case 'weektable': case 'crontab': case 'cron': _frmp.comp = 'jwtable'; _frmp.type = 'jwtable'; _ptype = 1; break;
			case 'slider': case 'slide': case 'slid': case 'sld': _frmp.comp = 'slider';  _frmp.comp = 'slider'; _frmp.type = 'slider'; _ptype = 1; break;
			case 'checklist': case 'list': _frmp.comp = 'checklist'; _ptype = 1; break;
			case 'checkbox': case 'check': _frmp.comp = 'check'; _ptype = 1; break;
			case 'rating': case 'stars': _frmp.comp = 'rating'; _ptype = 1; break;
			case 'select': _frmp.comp = 'select'; _ptype = 1; break;
			case 'radio': _frmp.comp = 'radio'; _ptype = 1; break;

			// texto / instrucao / rotulo gerenciavel
			case 'label': case 'hint': case 'static': case 'info':
				_ptype = 1;
				_frmp.comp = 'text';
				if(_frmp.type=='hint' && ('string'!=typeof(_frmp.variant) || _frmp.variant=='')) _frmp.variant = 'hint';
				_frmp.type = 'text_static';
				break;

			// botao comum
			case 'ubuttons': case 'ubutton': case 'button': case 'btn':
				_ptype = 1;
				_frmp.comp = 'ubuttons';
				_frmp.type = 'ubuttons';
				break;

			// botao submit
			case 'submit':
				_ptype = 1;
				_frmp.comp = 'ubuttons';
				_frmp.type = 'submit';
				// icones para eventos de data-set
				if(_frmp.icon=='') _frmp.icon = 'save';
				if(_frmp.icon_save=='') _frmp.icon_save = _frmp.icon;
				if(_frmp.icon_wait=='') _frmp.icon_wait = 'wait-borderless';
				if(_frmp.icon_err=='') _frmp.icon_err = 'alert';
				break;
		}

		//alert('tipo 1: ['+_frmp.type+'] _ptype=['+_ptype+']');

		// ajuster tipo em vlib
 		if(!_ptype) _frmp.type = vlib.type_resolv(_frmp.type);

		// alert('tipo 2: ['+_frmp.type+']');

 		// Identidade de sub componentes
		_frmp.idx = _idx;
		_frmp.id = _sid+'_'+_idx;
		if(_frmp.domid==''){
			// em layout gerenciado, os slots sao criados com _frmp.id
			if(uform_list[_nid].layout!='' && stdlib.getdom(_frmp.id)){
				_frmp.domid = _frmp.id;
			}else{
				_frmp.domid = stdlib.getdom(_idx) ? _idx : _frmp.id;
			}
		}

		// valor
		if(_frmp.value == ''){
			var _df = '';
			if(!stdlib.nothing(uform_list[_nid].values[_idx])) _df = uform_list[_nid].values[_idx];
			_frmp.value = _df;
		}

		// stdlib.logit(stdlib.debugobj(_frmp));
		// alert(stdlib.debugobj(_frmp));

		return(_frmp);
	}


	/* formato de objetos uform */
	function uform_properties(_sid, _config){

		var _frm = {

			// versao obtida remotamente
			version: -1,
	
			// estilo padrao a repassar para os componentes filhos - me,web,xp,vista,minui,minui-light,minui-dark
			style: 'me',

			// container e layout opcional gerenciado pelo proprio uform (ex: layout:'composer')
			domid: '',
			parent: '',
			layout: '',
			css: '',
	
			// campos do formulario
			fields: {},
			input_fields: {},				// objeto informado pelo programador para repasse puro
			count: 0,						// contagem de fields
			values: {},						// relacao entre nome de campos e seus valores
			rvalues: {},					// valores remotos obtidos da ultima vez, ajuda a evitar sobreposicao de valores nao alterados remotamente
	
			// ancora de filhos uajax
			anchor: '',
	
			/* captura de eventos */
			onchange: false,				/* evento para alteracao de qualquer campo */
			onsubmit: false,				/* evento para submissao do formulario */
			onsubmiterror: false,			/* evento disparado quando o formulario esta com erros */
			onsrcreply: false,				/* evento para resposta do datasource */
			onsetreply: false,				/* evento para resposta do dataset */
			onbuild: false,					/* evento apos construir o formulario */
			onenter: false,					/* evento apos teclar ENTER dentro de algum campo */
			onesc: false,					/* evento apos teclar ESC dentro de algum campo */
			onvalidation: false,			/* evento acionado sempre que ouver validacao de capos */

			// Flag substitutiva do evento ONENTER
			// Quanto ativada, o evento onenter é substituido pela chamada SUBMIT
			entersubmit: false,

			/* parametros auxiliares para dados remotos */
			datasource: {},
			dataset: {},
	
			icount: 0,						/* contador de verificacoes do metodo xhr datasource */
	
			/* array ou objeto de parametros submetidos */
			data: {},
			tdata: false,					/* dados extras a serem enviados uma unica vez */
	
			/* parametros de carregamento de conteudo */
			url: "",						/* url dos metodos: xhr, iframe */
	
			dsrc_nid: 0,					/* id do objeto uajax datasource */
			dset_nid: 0					/* id do objeto uajax dataSET */

		};

		/* importar propriedades do parametro */
		if('object'==typeof(_config)) for(var _kx in _config) _frm[_kx]=_config[_kx];

		/* dados devem estar em forma de objeto */
		if('object'!=typeof(_frm.values)) _frm.values = {};
		
		if('object'!=typeof(_frm.fields)) _frm.fields = {};
		_frm.input_fields = _frm.input_fields;
		_frm.count = stdlib.objcount(_frm.fields);

		_frm.sid = _sid;
		_frm.nid = stdlib.str2number(_frm.sid);
		_frm.domid = ('string'==typeof(_frm.domid) ? stdlib.trim(_frm.domid) : '');
		_frm.parent = ('string'==typeof(_frm.parent) ? stdlib.trim(_frm.parent) : '');
		_frm.layout = ('string'==typeof(_frm.layout) ? stdlib.strtolower(stdlib.trim(_frm.layout)) : '');
		_frm.css = ('string'==typeof(_frm.css) ? stdlib.trim(_frm.css) : '');
		if(_frm.domid=='' && (_frm.parent!='' || _frm.layout!='')) _frm.domid = _sid;


		// garantir objetos
		if('object'!=typeof(_frm.values)) _frm.values = {};
		if('object'!=typeof(_frm.rvalues)) _frm.rvalues = {};

		if('object'!=typeof(_frm.datasource)) _frm.datasource = {};
		if('object'!=typeof(_frm.dataset)) _frm.dataset = {};

		// versao numerica
		_frm.version = stdlib.toint(_frm.version);

		return(_frm);

	}



