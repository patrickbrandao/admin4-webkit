
	// propriedades de um objeto input
	function uform_input_properties(_sid, _config){

		var _inp = {

			// id do texbox interno
			control_id: '',

			// estilo - me,web,xp,vista
			style: 'me',
			/* icone interno */
			icon: '',

			// dom de instalacao
			domid: false,
			parent: '',						// DOM pai onde criar container automaticamente se domid nao existir
			setid: false,					/* id do objeto INPUT onde o valor será armazenado */

			/* tipo do textbox (conteudo)
			
			Tipos
			Modo validador automatico
			(COPIADO DE VLIB.JS, EDITAR LA PARA NAO ZONEAR O CODIGO)
				text: textbox comum
				fullname: nome com pelo menos duas palavras
				oneword: palavra sem espaco entre letras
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

			*/
			type: 'none',
			control_type: 'text',
			readonly: false,
			enabled: true,

			// tamanhos para textarea
			fontsize: -1,
			width: false,
			height: false,
			resize: true,
			// apelido de resize:
			resizable: -1,
			align: '',						// alinhamento de texto

			focus: false,					// o foco esta nesse objeto?
			validation: false,
			error: 0,						// em caso de validacao, mantem o codigo do erro
	
			// desativado!? 1=sim, 0=nao
			spinner: 0,						// quando tipo numerico, spinner, 0=nao, 1=sim html5, 2=sim javascript/css
			status: 1,
	
			// lista de opcoes
			value: '',						// valor incial

			// captura de eventos
			onchange: false,				// alterar o valor de um dos inputs
			oninput: false,					// disparo imediato a cada digitacao/colagem
			onkeypress: false,				// evento para tecla pressionada
			onenter: false,					// apos apertar ENTER
			onesc: false,					// apos apertar ESC
			onclick: false,					// apos clicar
			onkeydown: false,				// apos afundar tecla
			onkeyup: false,					// apos soltar tecla

			// captura de eventos para o uform
			onformchange: false,			// onchange do uform join
			onformenter: false,				// apos apertar ENTER
			onformesc: false,				// apos apertar ESC

			onautocomplete: false,			// evento ao clicar sobre opcao da lista de sugestoes do autocomplete
			onautoreply: false,				// evento ao receber dados remotos (permite interceptacao)

			onblur: false,					// perda do foco
			onfocus: false,					// foco
			ondblclick: false,				// duplo click
			onmousedown: false,				// botao do mouse apertado sobre input
			onmouseup: false,				// botao do mouse liberado sobre input
			onmousemove: false,				// mouse se movendo sobre input
			onmouseout: false,				// mouse saindo do espaco do input
			onmouseover: false,				// mouse entrando no espaco do input
			onselect: false,				// texto selecionado

	
			// microtime do ultimo evento interno
			lastevent: 0,
			// microtime do ultimo evento relacionado ao calendario
			lastcalevent: 0,
			// fechar calendario ao escolher
			selclose: true,
			format: '',
	
			// opcoes para
			autocomplete: false,
			
			// estilos personalizados
			placeholder: '',				// mensagem quando vazio
			_style: ''
		};

		// importar propriedades do parametro
		if('object'==typeof(_config))
			for(var _kx in _config)
				_inp[_kx]=_config[_kx];

		// ajuste do resize
		if(typeof(_inp.resizable)!='number') _inp.resize = (_inp.resizable ? true : false);

		/* adequar tipo */
		var _ev = 1; /* ativa validacao automatica */
		var _vtype = vlib.type_resolv(_inp.type);
		// Tipo de objeto no HTML deve ser padrao texto, o 'type' deve definir o tipo HTML
		_inp.control_type = 'text';
		// Tipo padrao
		_inp.type = _vtype;
		switch(_vtype){
			// Casos especiais apenas
			// - password: alterar tipo para HTML
			case 'password': _inp.control_type = 'password'; break;
			// - textarea: alterar tipo para HTML
			case 'textarea': _inp.control_type = 'textarea'; break;
			// - tipo calendario
			case 'date': _vtype = 'date'; _inp.type = 'date'; _inp.readonly = true; break;
			case 'text': _ev=0; break;
		}

		// stdlib.debug("["+_sid+"] TYPE="+_inp.type, true);

		/* propriedade de validacao */
		if(_ev || 'object'==typeof(_inp.validation)){
			if('object'!=typeof(_inp.validation)) _inp.validation = {};
			// formatar objeto de validacao
			_inp.validation.type = _vtype;
			_inp.validation = vlib.properties(_inp.validation);
			//stdlib.debug("validation enable", true);
		}else{
			// sem validacao
			//stdlib.debug("validation DISABLED", true);
			_inp.validation = false;
		}
		//stdlib.logit(_inp.validation);

		// completar SID
		_inp.sid = _sid;
		_inp.nid = stdlib.str2number(_inp.sid);
		if(!_inp.domid) _inp.domid = _sid;
		_inp.parent = ('string'==typeof(_inp.parent) ? stdlib.trim(_inp.parent) : '');
		_inp.control_id = _sid+'_input';
		_inp.error_id = _sid+'_error';
		_inp.spinner_id = _sid+'_spinner';
		_inp.auto_id = _sid+'_autocomplete';

		if(_inp.style!='me' && _inp.style!='web' && _inp.style!='xmim' && !uform_is_minui(_inp.style)) _inp.style = 'me';

		// garantir tamanho do textarea (nos estilos classicos; no minui o CSS/layout controla)
		if(_inp.control_type=='textarea' && !uform_is_minui(_inp.style)){
			if(!_inp.width) _inp.width = 280;
			if(!_inp.height) _inp.height = 70;
		}
		
		_inp.spinner = stdlib.toint(_inp.spinner);
		switch(_inp.align){
			case 'left':case 'right':case 'center':case 'justify':break;
			default:
				_inp.align = (_inp.type=='number' ? 'right':'left');
		}

		// configuracao de autocomplete
		var _autocomplete = {
			method: '',			// GET ou POST
			url: '',			// url do datasource
			data: {},			// dados adicionais, texto enviado em t

			wait: 0,			// tempo apos keyup para buscar dados no datasource
			text: '',			// texto do imput no momento do post,
			limit: 8,			// maximo de registros
			static: false,		// manter lista de autocomplete estatica (sempre visivel)
								// ou apenas quando houver opcoes (true)
			retries: 0,			// nao repetir tentativas em caso de falhas,
			timeout: 1,			// tempo maxima a esperar resposta do pedido
			width: 0,			// largura personalizada do campo de escolha
			height: 0,			// altura personalizada do campo de escolha
			max_width: 0,		// largura maxima, evitar que frase grandes ultrapassem o limite
			
			enterfirst: true,	// quando usuario estiver digitando e houver propostas de autocomplete,
								// enterfirst selecionará primeira opção caso o usuário tecle ENTER

			// opcoes internas
			usecache: true,		// usar cache off-line? (recomendavel)
			_open: false,		// flag para sinalizar se o menu esta aberto ou fechado
			_closetime: 0,		// timestampo com microsegundos para impedir reabertura apos selecao
			cache: {},			// cache de listas indexadas pelo texto solicitado
			text: '',			// texto enviado pela ultima vez
			list: {},			// lista interna de opcoes recebidas do datasource
			_count: 0,			// numero de itens em .list
			_nav: false,		// navegacao em menu ativa? quando typeof=number, determina o indice em list da opcao selecionada atual
			_backup: ''			// texto de backup quando a navegacao por menu em list
		};
		if('object'==typeof(_inp.autocomplete)){
			_inp.autocomplete = stdlib.objjoin(_inp.autocomplete, _autocomplete);
			if(!_inp.autocomplete.limit || _inp.autocomplete.limit > 20) _inp.autocomplete.limit = 8;
			if(_inp.autocomplete.url=='') _inp.autocomplete = false;
		}else _inp.autocomplete = false;
	
		// traducao do placeholder
		if(_inp.placeholder!='') _inp.placeholder = jlang_detect(_inp.placeholder);
		
		return(_inp);
	}
