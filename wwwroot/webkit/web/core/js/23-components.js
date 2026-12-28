/*
	Bibliotecas de inter-comunicacao entre componentes
	Lista de componentes:
	- jchart
	- jframe
	- jframe_frm
	- jgauge
	- jmainmenu
	- jmap
	- jprogress
	- jslider
	- jsmenu
	- jstab
	- jstab_tabs
	- jstree
	- jtable
	- jtree
	- jitem
	- jline
	- jsched
	- jgrid
	- jheatmap
	- jpage
	- jwtable
	- uajax
	- jrpc
	- ubuttons
	- udialog
	- uform
	- uform_select
	- uform_input
	- unotify
	- wide
	- loopback - testes

Parametros comuns a uma funcao
	_xid			- (int ou string) Identificador do componente
	_cname			- (string) nome do componente (lista acima)
	_component		- (object) Objeto linkado ao componente
	_event_id		- (string) Nome da propriedade que hospeda um evento (function)
	_default_return	- (mixed) Retorno padrao da funcao ou valor padrao para a propriedade em questao

Funcoes:
	cm_getcomponent(_xid, _cname)
		- Retorna objeto (linkado) do componente ou false

	cm_anchored(_component)
		- Analisa objeto do componente e retorna se ele esta ancorado (0=nao, 1=sim, 2=sem ancora)

	cm_event(_xid, _cname, _event_id, _default_return)
		- Executa evento hospedado em um componente
		- Retorna o retorno da funcao executada ou _default_return

	cm_engine_reply(_xid, _cname)
		- Executado quando o motor concluiu a tarefa e ja disponibilizou os dados recebidos remotamente

	cm_engine_stop(_xid, _cname)
		- Extermina motor XHR de um componente

	cm_engine_play(_xid, _cname)
		- Liga motor do componente, obedece parametro .wait

	cm_engine_std()
		- Retorna objeto com propriedades padroes para uso de motor XHR
		
	cm_engine_inside_request(__nid, __cname)
		- Funcao para invocar o disparo imediato do motor, para ser invocado com window.setInterval ou window.setTimeout
			invoca cm_engine_request(_xid, _cname)

	cm_engine_request(_xid, _cname)
		- Funcao final para disparo imediato do motor

	cm_engine_send(_xid, _cname, _tdata)
		- Liga motor imediatamente para envio de dado temporio em _tdata (objeto)

	cm_engine_pause(_xid, _cname, _pause)
		- Para o motor e coloca em modo pause e finaliza interval/retry/timeout,
			para reiniciar o motor será necessario executar: cm_engine_play/cm_engine_send/cm_engine_play

	cm_engine_untimer(_xid, _cname)
		- Interrompe todos os cronometros do motor, responsaveis por medir timeout, interval e retry

	cm_engine_timeout(_nid, _cname, _act)
		- Funcao executada quando o cronometro de timeout chega ao limite, fara analise
			de retries

	cm_engine_inside_timeout(__nid, __cname, __act)
		- Semelhante a cm_engine_timeout, mas para ser hospedada em window.setInterval ou window.setTimeout

	cm_engine_retry(_nid, _cname)
		- Funcao invocada por timeout para tentar nova conexao com lado servidor

	cm_engine_interval(_xid, _cname)
		- Funcao de analise de interval, se houver interval definido e repeat nao infringido, repeti requisicao

	cm_engine_statuscode(_nid, _cname, _status)
		- Funcao que analise se ha funcao global capturando eventos de recebimento de status HTTP enviado
			pelo servidor remoto

	cm_checkup(_xid, _cname)
		- Testa o componente
			retorna TRUE se o componente existe e esta operacional
			e FALSE caso contrario, nao manipula nenhuma propriedade do componente

	cm_engine_autoclean(_xid, _cname)
		- Funcao que analise o componente para executar auto-destruicao, caso esteja desancorado
			ou tenha terminado suas tarefas remotas e com cleanup ativo

	cm_destroy(_xid, _cname)
		- Destroi totalmente o componente, se o evento ondestroy existir, consulta o mesmo para possiver abortagem
		
	cm_clean(_xid, _cname, _do_destroy)
		- Limpa componente, se _do_destroy for TRUE, consulta o evento ondestroy (apelido de cm_destroy)

	cm_autoclean(_xid, _cname, _do_destroy)
		- Redireciona para cm_clean

*/


// variaveis globais e configuracao mestre

/* ---------------------------------------------------------------------------------------------------------------- */

// valores padroes universais para motor generico cm_engine
cm_engine_globals = {
	store: 0,					// qualquer coisa armazenado pelo programador
	headers: {},				// cabecalhos padroes
	statuscode: {},				// funcoes de erros especificos para tipo de resposta
	method: 'POST',				// metodo padrao de postagem de parametros, GET ou POST

	// eventos globais
	onerror: false,				// funcao global para captura de erros HTTP

	// controle de requisicoes
	wait: 0,					// (float) tempo de espera antes de iniciar a tarefa (aguarda antes requsicao inicial)
	retries: 0,					// (int) numero de tentativas, inicializar com >0 para decrescer nas tentativas
	timeout: 0,					// (float) tempo a aguardar a resposta do servidor

	/* estatisticas globais
		.count = numero de requisicoes atendidas pelo servidor
		.timeout = numero de requisicoes em timeout
		.err = numero de erros do lado servidor (timeout, crash, etc...)
		.request = numero de requisicoes enviadas ao servidor
		.retries = numero de vezes que a requisicao foi repetida (retentativas)
		.lifetime = tempo de vida do motor desde sua criacao
		.download = numero de bytes recebidos
		.upload = numero de bytes enviados
	*/
	stats: {
		replies: 0,
		timeout: 0,
		err: 0,
		request: 0,
		retries: 0,
		maxretries: 0,
		lifetime: 0,
		download: 0,
		upload: 0
	}

};

/* ------------------------------------------------------------------------------- */

	// ajustar valor de metodo para valor utilizado pelo motor
	// Valores retornaveis:
	//   iframe, xhr, html, static
	// 
	function cm_parse_load_method(_load_method){
		var _method = 'html';
		_load_method = stdlib.strtolower(_load_method);
		switch(_load_method){
			case 'local':
			case 'static':
			case 'list':
			case 'ls':
				_method = 'static';
				break;
			case 'iframe':
			case 'url':
			case 'u':
				_method = 'iframe';
				break;
			case 'xhr':
			case 'ajah':
			case 'http':
			case 'http':
			case 'json':
			case 'ujson':
			case 'js':
				_method = 'xhr';
				break;
			default:
				_method = 'html';
		}
		return _method;
	}



/* ------------------------------------------------------------------------------- */

// Lista de componentes (chaves) e valores (funcoes) para obter o objeto do componente
cm_component_object_callbacks = {};
cm_component_reply_callbacks = {};
cm_component_clean_callbacks = {};
cm_component_cleanup_callbacks = {};

// cm_register_object_callback(_cname, _callback_fnc);
// cm_register_reply_callback(_cname, _callback_fnc);
// cm_component_clean_callbacks(_cname, _callback_fnc);
// cm_register_cleanup_callback(_cname, _callback_fnc)

// Registrar funcao para obter objeto dos componentes
function cm_register_object_callback(_cname, _callback_fnc){
	if( _cname != '' && 'function' == typeof(_callback_fnc) ){
		cm_component_object_callbacks[_cname] = _callback_fnc;
		return 1;
	}
	return 0;
}

// Registrar funcao para obter objeto dos componentes
function cm_register_reply_callback(_cname, _callback_fnc){
	if( _cname != '' && 'function' == typeof(_callback_fnc) ){
		cm_component_reply_callbacks[_cname] = _callback_fnc;
		return 1;
	}
	return 0;
}

// Registrar funcao para destruir objeto dos componentes
function cm_register_clean_callback(_cname, _callback_fnc){
	if( _cname != '' && 'function' == typeof(_callback_fnc) ){
		cm_component_clean_callbacks[_cname] = _callback_fnc;
		return 1;
	}
	return 0;
}

// Registrar funcao para resetar lista de objetos em um componente
function cm_register_cleanup_callback(_cname, _callback_fnc){
	if( _cname != '' && 'function' == typeof(_callback_fnc) ){
		cm_component_cleanup_callbacks[_cname] = _callback_fnc;
		return 1;
	}
	return 0;
}

// obter objeto do componente
function cm_getcomponent(_xid, _cname){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	var _component = false;

	// Localizar objeto
	if('function'==typeof(cm_component_object_callbacks[_cname])){
		var _component_get_fnc = cm_component_object_callbacks[_cname];
		//stdlib.logit("cm_getcomponent("+_xid+") found by callback, _cname=["+_cname+"]");
		_component = _component_get_fnc(_nid);
	//}else{
	//	stdlib.logit("cm_getcomponent("+_xid+") NOT FOUND, _cname=["+_cname+"]");
	}
	return _component;
}
	// else{
	// 	// Metodo antigo
	// 	switch(_cname){
		//case 'jchart': _component = 'object' == typeof(jchart_list[_nid]) ? jchart_list[_nid] : false; break;
		//case 'jframe': _component = 'object' == typeof(jframe_list[_nid]) ? jframe_list[_nid] : false; break;
		//case 'jframe_frm': _component = 'object' == typeof(jframe_frm_list[_nid]) ? jframe_frm_list[_nid] : false; break;
		//case 'jmainmenu': _component = 'object' == typeof(jmainmenu_list[_nid]) ? jmainmenu_list[_nid] : false; break;
		//case 'jgauge': _component = 'object' == typeof(jgauge_list[_nid]) ? jgauge_list[_nid] : false; break;
		//case 'jmap': _component = 'object' == typeof(jmap_list[_nid]) ? jmap_list[_nid] : false; break;
		//case 'jprogress': _component = 'object' == typeof(jprogress_list[_nid]) ? jprogress_list[_nid] : false; break;
		//case 'jslider': _component = 'object' == typeof(jslider_list[_nid]) ? jslider_list[_nid] : false; break;
		//case 'jsmenu': _component = 'object' == typeof(jsmenu_list[_nid]) ? jsmenu_list[_nid] : false; break;
		//case 'jstab': _component = 'object' == typeof(jstab_list[_nid]) ? jstab_list[_nid] : false; break;
		//case 'jstab_tabs': _component = 'object' == typeof(jstab_tabs_list[_nid]) ? jstab_tabs_list[_nid] : false; break;
		//case 'jstree': _component = 'object' == typeof(jstree_list[_nid]) ? jstree_list[_nid] : false; break;
		//case 'jsched': _component = 'object' == typeof(jsched_list[_nid]) ? jsched_list[_nid] : false; break;
		//case 'jgrid': _component = 'object' == typeof(jgrid_list[_nid]) ? jgrid_list[_nid] : false; break;
		//case 'jitem': _component = 'object' == typeof(jitem_list[_nid]) ? jitem_list[_nid] : false; break;
		//case 'jline': _component = 'object' == typeof(jline_list[_nid]) ? jline_list[_nid] : false; break;
		//case 'jpage': _component = 'object' == typeof(jpage_list[_nid]) ? jpage_list[_nid] : false; break;
		//case 'jwtable': _component = 'object' == typeof(jwtable_list[_nid]) ? jwtable_list[_nid] : false; break;
		//case 'uajax': _component = 'object' == typeof(uajax_list[_nid]) ? uajax_list[_nid] : false; break;
		//case 'jrpc': _component = 'object' == typeof(jrpc_list[_nid]) ? jrpc_list[_nid] : false; break;
		//case 'ubuttons': _component = 'object' == typeof(ubuttons_list[_nid]) ? ubuttons_list[_nid] : false; break;
		//case 'udialog': _component = 'object' == typeof(udialog_list[_nid]) ? udialog_list[_nid] : false; break;
		//case 'uform': _component = 'object' == typeof(uform_list[_nid]) ? uform_list[_nid] : false; break;
		//case 'uform_select': _component = 'object' == typeof(uform_select_list[_nid]) ? uform_select_list[_nid] : false; break;
		//case 'uform_input': _component = 'object' == typeof(uform_input_list[_nid]) ? uform_input_list[_nid] : false; break;
		//case 'unotify': _component = 'object' == typeof(unotify_list[_nid]) ? unotify_list[_nid] : false; break;
		//case 'wide': _component = 'object' == typeof(wide_list[_nid]) ? wide_list[_nid] : false; break;
		//case 'glib': _component = 'object' == typeof(glib_list[_nid]) ? glib_list[_nid] : false; break;
		//case 'loopback': _component = 'object' == typeof(loopback_list[_nid]) ? loopback_list[_nid] : false; break;
	//}
	//if(typeof(_component)!='object') stdlib.logit("FAILURE ON "+_xid+" / "+_cname);


// testar ancoragem do objeto, verifica se é fantasma
// caso ancoragem seja falsa, o objeto deve ser destruido
// 0 - ancoragem perdida
// 1 - ancoragem OK
// 2 - sem ancoragem mas operacional
function cm_anchored(_component){
	// ancoragem pelo DOMID
	if('string' == typeof(_component['domid']) && _component['domid'] != '')
		return stdlib.getdom(_component['domid']) ? 1 : 0;
	// ancorado em outro componente/documento
	if('string' == typeof(_component['anchor']) && _component['anchor'] != '')
		return stdlib.getdom(_component['anchor']) ? 1 : 0;
	return 2;
}
//xyz = '';
// executar evento armazenado no componente
function cm_event(_xid, _cname, _event_id, _default_return){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	// obter componente
	var _component = cm_getcomponent(_nid, _cname);
	if('object' != typeof(_component)) return _default_return;
	
	// retorno padrao
	if('undefined'==typeof(_default_return)) _default_return = true;

	// obter vento
	if('function'!=typeof(_component[_event_id])) return _default_return;

	var _fnc = _component[_event_id];
	var _ret = _fnc(_nid);
	if('undefined'==_ret) _ret = _default_return;
	return _ret;
}


// funcao de recepcao de dados
function cm_engine_reply(_xid, _cname){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	// obter componente
	var _component = cm_getcomponent(_nid, _cname);
	if('object' != typeof(_component)) return;

	//stdlib.logit("cm_engine_reply(_xid, _cname) CALLED, _xid="+_xid+" _cname="+_cname+" _component.loadmethod="+_component.loadmethod);

	var _dt = false;
	// coletar dados no formato a ser tratado
	switch(_component.loadmethod){
		case 'json': _dt = _component.json; break;
		case 'xml': _dt = _component.xml; break;
		case 'integer': _dt = _component.integer; break;
		case 'float': _dt = _component.float; break;
		// xhr / html / text
		default: _dt = _component.content; break;
	}

	// camada de interceptacao de dados recebidos e reescrita
	var _continue = true;
	if('function'==typeof(_component.ondatarx)){
		_dt = (_component.ondatarx(_nid, _dt));
		if('boolean'==typeof(_dt) && !_dt) return;
	}

	// Invocar funcao para receber os dados no lado do componente
	if('function'==typeof(cm_component_reply_callbacks[_cname])){
		var _component_reply_fnc = cm_component_reply_callbacks[_cname];
		// stdlib.logit("cm_engine_reply() found by callback, _cname="+_cname);
		_component_reply_fnc(_nid, _dt);
	}

	// funcao onreply do usuario
	_continue = true;
	if('function'==typeof(_component.onreply)){
		var _c = _component.onreply(_nid, _dt);
		if('boolean'==typeof(_c)) _continue = (_c);
	}
	if(!_continue) return;

}

// else{
// 	// Obter funcao interna do componente no metodo antigo
// 	switch(_cname){
	//case 'jchart': jchart_reply(_nid, _dt); break;
	//case 'jframe': jframe_reply(_nid, _dt); break;
	//case 'jframe_frm': jframe_frm_reply(_nid, _dt); break;		
	//case 'jmainmenu': jmainmenu_reply(_nid, _dt); break;
	//case 'jgauge': jgauge_reply(_nid, _dt); break;
	//case 'jmap': jmap_reply(_nid, _dt); break;
	//case 'jprogress': jprogress_reply(_nid, _dt); break;
	//case 'jslider': jslider_reply(_nid, _dt); break;
	//case 'jsmenu': jsmenu_reply(_nid, _dt); break;
	//case 'jstab': jstab_reply(_nid, _dt); break;
	//case 'jstab_tabs': jstab_tabs_reply(_nid, _dt); break;
	//case 'jstree': jstree_reply(_nid, _dt); break;
	//case 'jsched': jsched_reply(_nid, _dt); break;
	//case 'jgrid': jgrid_reply(_nid, _dt); break;
	//case 'jitem': jitem_reply(_nid, _dt); break;
	//case 'jline': jline_reply(_nid, _dt); break;
	//case 'jpage': jpage_reply(_nid, _dt); break;
	//case 'jwtable': jwtable_reply(_nid, _dt); break;
	//case 'uajax': uajax_reply(_nid, _dt); break;
	//case 'jrpc': jrpc_reply(_nid, _dt); break;
	//case 'ubuttons': ubuttons_reply(_nid, _dt); break;
	//case 'udialog': udialog_reply(_nid, _dt); break;
	//case 'uform': uform_reply(_nid, _dt); break;
	//case 'uform_select': uform_select_reply(_nid, _dt); break;
	//case 'uform_input': uform_input_reply(_nid, _dt); break;
	//case 'unotify': unotify_reply(_nid, _dt); break;
	//case 'wide': wide_reply(_nid, _dt); break;
	//case 'glib': glib_reply(_nid, _dt); break;
	//case 'loopback': loopback_reply(_nid, _dt); break;
//}



// interromper motor do componente
function cm_engine_stop(_xid, _cname){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	var e;
	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)) return(false);
	if('object'==typeof(_component.xhttp)) try{ _component.xhttp.abort(); } catch(e){}
	_component.xhttp = false;
	_component.xstatus = 9;
	return true;
}

// play da reqsuicicao
function cm_engine_play(_xid, _cname){

	//DEBUG   stdlib.logit("Played "+_xid);
	//stdlib.logit("cm_engine_play("+_xid+", "+_cname+") started");

	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)){
		//DEBUG   stdlib.logit("Played failure on "+_xid+" cname="+_cname);
		stdlib.logit("cm_engine_play("+_xid+", "+_cname+") fail, cm_component start error");
		return(false);
	}

	if('undefined'==typeof(_component.wait)) _component.wait = 0;

	// tempo de espera para disparo
	var _wait = stdlib.sec2ms(_component.wait);

	// zerar estatisticas ao ligar motor
	_component.stats = {
		replies: 0,
		timeout: 0,
		err: 0,
		request: 0,
		retries: 0,
		maxretries: 0,
		lifetime: 0,
		download: 0,
		upload: 0
	};

	//stdlib.logit("cm_engine_play("+_xid+", "+_cname+")");

	if(_wait){
		// disparo retardado
		if(_component.jstimer_wait) window.clearTimeout(_component.jstimer_wait);
		//DEBUG   stdlib.logit("Play with wait "+_nid);
		_component.jstimer_wait = window.setTimeout(function(){ cm_engine_inside_request(_nid, _cname); }, _wait);
	}else{
		// disparo imediato
		//DEBUG   stdlib.logit("Play DIRECT "+_nid);
		cm_engine_request(_nid, _cname);
	}
	return _nid;
}

// envio de informacao temporaria
function cm_engine_send(_xid, _cname, _tdata){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)) return(false);

	// objeto a ser enviado como dados temporarios
	var _temp_data = {};

	// tdata presente no componente
	if('object'==typeof(_component.tdata)) _temp_data = stdlib.unlink(_component.tdata);

	// agregar tdata enviada nesse funcao

	// tdata informado, gravar no motor
	if('object'==typeof (_tdata))
		for(var _tx in _tdata)
			_temp_data[_tx] = stdlib.unlink(_tdata[_tx]);

	// devolver tdata
	_component.tdata = (_temp_data);

	// disparar contra servidor
	cm_engine_request(_nid, _cname);
}



// propriedades basicas para operar remotamente
function cm_engine_std(){
	// instalar propriedades basicas para operacao com motor
	var _defaults = {
		agent: 'uAjaxCM',			// nome do componente no lado cliente
		
		// ancoragem e instalacao
		anchor: '',					// ancora, se o DOM com esse ID deixar de existir o motor morre automaticamente
		domid: '',					// dom de instalacao do conteudo obtido

		cleanup: false,				// destruir componente quando atividades encerrarem?
		errno: 0,					// codigo do erro durante execucao
		datatype: '',				// tipo de conversao da resposta, padrao: text. Opcoes: text/xhr,float,integer,xml,json

		// conteudo de retornos remotos
		content: "",				// conteudo obtido remotamente, padro para datatype = text
		// o conteudo será convertido de acordo com o tipo de 'datatype' em:
		json: false,				// objeto JSON
		xml: false,					// objeto XML
		integer: 0,					// numero inteiro
		float: 0.0,					// numero de ponto flutuante

		// quando datatype = text/xhr, procurar tag SCRIPT e executa o codigo transportado com eval
		exec: true,
		inner: true,				// aplicar texto obtido dentrod e domid?
		seqid: 0,					// numero sequencial para controle de requisicoes

		// controle de cache
		cache: false,				// permitir cache? RECOMENDAVEL: FALSE
		cachetime: 0,				// se cache=true, cachetime determina o tempo para manter em cache (segundos)
		cache_id: 0,				// id de cache
		cache_expire: 0,			// timestamp unix de quando o cache expira
		/*
			flag para ignorar conteudo repetido
			modified compara o conteudo recebido com o anterior
				false - todos os eventos de processamento de dados serão processados mesmo sendo igual
				true  - so irá disparar eventos de processamento de dados se as informacoes enviadas
						forem diferentes da ultima resposta
		*/
		modified: true,
		// keepalive: -1,	// -1 = nao mexer, 0/false = nao, 1/true = sim

		// controle de cabeçalhos
		headers: {},				// cabecalhos a serem enviados

		// tipo do cabecalho Content-Type - application/x-www-form-urlencoded
		contentType: 'application/x-www-form-urlencoded',
		charset: 'UTF-8',
		/*
		jQuery: contentType: "application/x-www-form-urlencoded; charset=UTF-8"
		contentType: "application/x-www-form-urlencoded; charset=UTF-8"
		areq.setRequestHeader("Content-Type","application/x-javascript; charset:ISO-8859-1"); 		
		try { 
			response.setCharacterEncoding("UTF-8"); 
			response.getWriter().write("this._data = " + js + ";"); 
			response.flushBuffer(); 
		} catch (Exception e) { 
			// ignore exception here 
		} 
		http_request.overrideMimeType('text/xml; charset=iso-8859-1');
		if (http_request.overrideMimeType) {  
			http_request.overrideMimeType('text/xml; charset=iso-8859-1');  
		}
		*/
		
		// eventos
		onplay: false,				// funcao a executar (sempre) antes de disparar o motor contra o servidor
		onstatuschange: false,		// funcao a executar quando o status do objeto xhr mudar
		ontimeout: false,			// funcao a executar quando o servidor remoto nao responder
		onretry: false,				// funcao a executar antes de tentar nova requisicao com o servidor
		onerror: false,				// funcao a executar quando houver erro na requisicao
		onreply: false,				// funcao apos receber retorno do conteudo remoto com sucesso
		ondestroy: false,			// funcao a executar quando o motor for finalizado, antes da destruicao em si
		onpause: false,				// funcao a executar quando o motor entrar em modo pause
		onrepeatover: false,		// funcao a executar quando repeat atingido
		ondatarx: false,			// funcao de traducao de dados recebidos

		// objeto do motor XHR
		http_status: 0,
		xhttp: false,				// var que contera objeto XmlHttpRequest
		method: 'POST',				// metodo de postagem de parametros, GET ou POST

		// array ou objeto de parametros submetidos
		data: false,				// objeto com parametro:valor a ser enviado (via GET ou POST, depende de .method
		edata: false,				// semelhante a 'data', usado para auxilio em refresh do objeto sem reescrita do 'data'
		tdata: false,				// dados extras a serem enviados uma unica vez (temporario)

		// alvo remoto a ser requisitado (URN), nao pode conter um dominio/ip/porta diferente
		url: "",					// url dos metodos: xhr, iframe
		query_string: "",			// INTERNA: string completa de requisicao GET (url com querystring)
		post_string: "",			// INTERNA: string completa de requisicao POST (apenas variaveis de data, edata e tdata)

		// modo XHR sincrono/assincrono
		async: true,

		// controle para pemitir stop/start do motor
		xstatus: 0,					/*	controle de stop/start
										0=nao iniciado
										1-4 - status xhttp/XHR
										5 - servico concluido
										6 - evento onstatechange impediu continuacao
										7=pausado
										8=pausado aguardando wait (tempo de pause)
										9=parado
										10 - reposta http invalida recebida pelo servidor
										11 - ancora desconectada
										12 - motor parado em transito
									*/

		// codico http da ultima resposta do servidor
		statuscode: false,

		// controle de requisicoes
		wait: 0,					// (float) tempo de espera antes de iniciar a tarefa (aguarda antes requsicao inicial)
		pause: 0,					// (float) tempo de espera apos pause antes de reiniciar o motor
		interval: 0,				// (float) intervalo de re-carregamento automatico para metodo xhr
		repeat: 0,					// (int) numero limite de requisicoes a serem solicitadas no servidor a cada .interval
		retries: 0,					// (int) numero de tentativas, inicializar com >0 para decrescer nas tentativas
		timeout: 0,					// (float) tempo a aguardar a resposta do servidor, se demorar mais do que timeout, o motor considera que o servidor esta com problemas
		ping: 0,					// tempo em milisecundos que o servidor demorou para responder

		// variaveis internas
		process: 0,					// flag de sinalizacao de processamento XHR ativo, 0=nao esta em execucao, 1=em execucao

		// controle de tempo
		lifetime: 0,				// (float) se definido, determina o tempo de vida do motor em ms a partir da requisicao

		starttime: 0,				// microtimetamp do momento de criacao do motor
		stoptime: 0,				// microtimestamp do momento em que o motor parou (trabalho concluido)
		playtime: 0,				// microtimestamp do momento em que a requisicao foi criada
		endtime: 0,					// microtimestamp do momento em que a requisicao foi finalizada
		lastreply: 0,				// microtimestamp da ultima resposta do servidor remoto (statuschange)

		// CONTROLE INTERNO
		stats: {
			replies: 0,
			timeout: 0,
			err: 0,
			request: 0,
			retries: 0,
			maxretries: 0,
			lifetime: 0,
			download: 0,
			upload: 0
		},					/* objeto com estatisticas:
										.replies: numero de requisicoes atendidas pelo servidor
										.timeout: numero de requisicoes em timeout
										.err: numero de erros do lado servidor (timeout, crash, etc...)
										.request: numero de requisicoes enviadas ao servidor
										.retries: numero de vezes que a requisicao foi repetida (retentativas)
										.lifetime: tempo de vida do motor desde sua criacao
										.download: numero de bytes recebidos
										.upload: numero de bytes enviados
									*/

		// variaveis internas para controle de intervalo e timeout em javascript setTimeout e setInterval
		jstimer_wait: 0,			// tempo de aguardo para iniciar motor  - TIMEOUT
		jstimer_interval: 0,		// tempo de aguardo entre requisicoes repetitivas via .interval - TIMEOUT
		jstimer_lifetime: 0,		// tempo de aguardo antes de destruir o motor por lifetime maximo - TIMEOUT
		jstimer_pause: 0,			// tempo de aguardo em pause antes de reinciair motor - TIMEOUT
		jstimer_timeout: 0			// tempo de aguardo ate o tempo limite de timeout (sem resposta) - TIMEOUT

	};
	
	// forcar parametros globais nas opcoes padroes
	for(var _ix in cm_engine_globals) _defaults[_ix] = (cm_engine_globals[_ix]);
	
	// zerar stats
	//for(var _jx in _defaults.stats) _defaults.stats[_jx] = 0;

	return _defaults;
}

// funcao de play a ser armazenada no setTimeout, o LIXO do internet explorer ferra tudo se voce chamar a funcao direta
function cm_engine_inside_request(__nid, __cname){
	var _nid = (__nid);
	var _cname = (__cname);
	cm_engine_request(_nid, _cname);
}

// recebe objeto do componente, cria o esquema de requisicao e dispara o motor,
// retornando objeto com propriedades atualizadas
// retorna:
// 		0		requisicao criada com sucesso
//		1		erro, componente nao existe
//		2		erro, componente perdeu ancoragem
//		3		erro, onplay cancelou a requisicao
//		4		erro, impossivel criar motor XHR
//		5		erro, onstatuschange cancelou a requisicao
//		6		erro, sem URL
//
function cm_engine_request(_xid, _cname){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	//DEBUG   stdlib.logit("Request start "+_nid);

	// obter componente
	var _component = cm_getcomponent(_nid, _cname);
	if('object' != typeof(_component)){
		//DEBUG   stdlib.logit("REQUEST FAILURE "+_nid);
		_component.errno = 1001;
		return 1;
	}

	// testar ancoragem do componente
	if(!cm_anchored(_component)){
		//DEBUG   stdlib.logit("Request anchored failure on "+_nid);

		_component.xstatus = 11;	// sem ancora
		_component.errno = 1002;
		return 2;
	}

	//DEBUG   stdlib.logit("cm_engine_request("+_xid+", "+_cname+") called");

	// instalar propriedades ausentes
	var _std = cm_engine_std();
	for(var _idx in _std) if('undefined' == typeof(_component[_idx])) _component[_idx] = _std[_idx];
	
	// CRITICAS

	// resolver conflito entre datatype e loadmethod
	// _component.datatype
	var _mt = '';
	if('string' == typeof(_component['loadmethod']) && _component.loadmethod != '') _mt = _component['loadmethod'];
	if('string' == typeof(_component['datatype']) && _component.datatype != '') _mt = _component['datatype'];
	_component.loadmethod = _component.datatype = _mt;

	// metodo http
	if(_component.method!='POST' && _component.method != 'post' && _component.method != 'p'  && _component.method != 'P')
		_component.method = 'GET';

	//DEBUG  stdlib.logit("XID="+_xid+" repeat="+_component.repeat+" interval="+_component.interval);

	// interromper motor caso esteja ativo
	if('object'==typeof(_component.xhttp)) try{ _component.xhttp.abort(); } catch(e){}
	_component.xhttp = false;

	// invocar evento onplay, capaz de abortar a requisicao
	if('function' == typeof(_component['onplay']) ){
		var _op = _component.onplay(_nid);
		var _tof = typeof(_op);
		if('boolean'==_tof && !_op){
			//DEBUG   stdlib.logit("Request onplay failure on "+_nid);

			_component.errno = 1003;
			return 3;
		}
		// onplay retornou objeto, agregar a propriedade tdata
		if(_tof == 'object') _component.tdata = stdlib.unlink(_op);
	}

	// marcar tempo da requisicao inicial
	if(!_component.starttime) _component.starttime = stdlib.utime();

	// numero de sequencia da requisicao
	_component.seqid++;

	// destruir sistema de cronometros de timeout/repeat
	cm_engine_untimer(_nid, _cname);

	// criar MOTOR
	_component.xhttp = false;
	_component.xhttp = stdlib.newAjax();
	_component.xhttp.xstatus = 0;
	if(!_component.xhttp){
		_component.errno = 1004;
		return 4;
	}

	// controle de cache -c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c-c
	if(!_component.cache){
		// cache desativado, otimo!, enviar sempre chave baseada em tempo
		// para impedir que o navegador consiga armazenar no cache
		_component.cache_id = stdlib.microtime();
	}else{
		// cache ativo..., perigoso, mas fazer o que né...
		// id inicial
		if(!_component.cache_id) _component.cache_id = stdlib.microtime();

		// caso expiracao determinada, calcular id para caso expirado
		if(_component.cachetime){
			// expiracao ativa...
			if(!_component.cache_expire){
				// sem expiracao marcada, primeira vez, apenas preencher timestamp de expiracao
				_component.cache_expire = stdlib.time() + _component.cachetime;

			}else{
				// tempo de expiracao ja marcado, verificar se expirou
				if(_component.cache_expire <= stdlib.time()){
					// expirou, renovar id e data de expiracao
					_component.cache_id = stdlib.microtime();
					_component.cache_expire = stdlib.time() + _component.cachetime;
				//}else{
				// nao expirou ainda
				}
			}
			_component.cache_id = stdlib.microtime();
		//}else{
		// sem cachetime, manter id eternamente!!!
		}
	}

	/* -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- */

	// sequencia de query-string (independe de metodo)
	var _get_vars = {};
	var _data_vars = {};

	// anexar id de cache
	//_get_vars.nocache = _component.cache_id;
	_get_vars.nc = _component.cache_id;


	// Parametros adicionais (descontinuado apos o fim do desenvolvimento)
	// enviar seqid apenas se cache desativado, senao vai impedir o funcionamento do cache
	//if(!_component.cache) _get_vars.seqid = _component.seqid;
	// sid e nid
	//_get_vars.nid = _nid;
	//_get_vars.sid = _component.sid;
	// domid e anchor
	//if(_component.domid!='') _get_vars.domid = _component.domid;
	//if(_component.anchor!='') _get_vars.anchor = _component.anchor;
	// nome do componente e nome do agente
	//_get_vars.agent = _component.agent;

	// copiar data e tdata para _data_vars
	if(_component.data) for(var _dx in _component.data) _data_vars[_dx] = _component.data[_dx];
	if(_component.edata) for(var _dx in _component.edata) _data_vars[_dx] = _component.edata[_dx];
	if(_component.tdata) for(var _dx in _component.tdata) _data_vars[_dx] = _component.tdata[_dx];

	// fechar strings
	// obj2uri = encodeURIComponent
	// obj2qs = escape
	//- var _get_string = stdlib.obj2qs(_get_vars);
	//- var _data_string = stdlib.obj2qs(_data_vars);
	var _get_string  = stdlib.obj2uri(_get_vars);
	var _data_string = stdlib.obj2uri(_data_vars);

	// enviar tudo na URL se o metodo for GET
	if(_component.method == 'GET') _get_string += '&' + _data_string;

	// montar URL do pedido
	var _url = _component.url;

	if(_url==''){
		_component.errno = 1006;
		return 6;
	}

	/* construir .request_string */
	if((_url.indexOf('?',0)===-1?false:true)){
		/* possui '?' , colocar &nocache=nnnnnn */
		_url = _url + "&" + _get_string;
	}else{
		/* NAO possui '?' , colocar ?nocache=nnnnnn */
		_url = _url + "?" + _get_string;
	}
	//DEBUG   stdlib.logit("URL=["+_url+"]");

	// armazenar para informacoes
	// ambos os metodos - GET e POST
	_component.query_string = _url;

	// metodo POST
	_component.post_string = '';
	if(_component.method == 'POST') _component.post_string = _data_string;

	// disparar state change zero
	// caso funcao do usuario desative a execucao com um FALSE, aborta continuacao
	if('function' == typeof(_component['onstatuschange']) ){
		var _op = _component.onstatuschange(_nid);
		if('boolean'==typeof(_op) && !_op){
			//DEBUG   stdlib.logit("Request onstatuschange failure on "+_nid);
			_component.xhttp.xstatus = 6;
			_component.errno = 1005;
			return 5;
		}
	}

	/* -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- */

	// Criar funcao de camada / retorno
	var _callback_str = '_callback_fnc = function(){ cm_engine_xhr_reply('+_nid+', "'+_cname+'"); }';
	_callback_fnc = eval(_callback_str);
	_component.xhttp.onreadystatechange=_callback_fnc;

	// dar partida / ignicão
	_component.xhttp.open(_component.method, _url, _component.async);

	// registrar cabecalhos
	if('object' == typeof(_component.headers)){
		stdlib.setHeaders(_component.xhttp, _component.headers);
	}

	// --------------------------------------------

	// enviar cabecalho de tipo
	var _contentType = '';
	var _ct = (_component.contentType);
	var _cs = (_component.charset);
	if(_ct!=''||_cs!=''){
		_contentType = (_ct=='' ? 'application/x-www-form-urlencoded' : _ct);
		if(_cs!='') _contentType += '; charset='+stdlib.strtoupper(_cs);
	}
	if(_contentType)
		try{ _component.xhttp.setRequestHeader("Content-type", _contentType); }catch(e){}
	//stdlib.logit("ContentType=["+_contentType+"]");

	// --------------------------------------------
	// disparar motor contra o servidor
	if(_component.method=='POST'){
		// enviar cabecalho de tipo
		//-if(_component.contentType!='')
		//-	try{ _component.xhttp.setRequestHeader("Content-type", _component.contentType); }catch(e){}
		
		// enviar em modo POST
		try{ _component.xhttp.send(_data_string); }
		catch(e){
			// erro no send
			_component.errno = 70;
			_component.stats.err++;
			if(stdlib.isfunction(_component.onerror)) _component.onerror(_nid, 70, 'xhttp.send.post.try_error');
		}
	}else{
		// enviar tudo na string via GET
		// o imbecil do internet explorer nao suporta false com parametro de send()
		try{ _component.xhttp.send(null); }
		catch(e){
			// erro no send
			_component.errno = 71;
			_component.stats.err++;
			if(stdlib.isfunction(_component.onerror)) _component.onerror(_nid, 71, 'xhttp.send.get.try_error');
		}
	}

	// contador de requisicoes enviadas
	_component.stats.request++;
	_component.playtime = stdlib.microtime();

	// iniciar contador de timeout
	cm_engine_timeout(_nid, _cname, 1);

	_component.errno = 0;

	//DEBUG   stdlib.logit("Request SENDED TO SERVER on "+_nid+" seqid="+_component.seqid);

	return(true);
}





/* -------------------------------- CONTROLE DE TEMPO, TIMEOUT e INTERVALOS ----------------------------------------------- */



// dar pause em motor
function cm_engine_pause(_xid, _cname, _pause){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)) return;

	// motor morto....
	if(typeof(_component)!='object') return(false);

	var _mpause = 0;
	_pause = stdlib.toint(_pause);
	
	// parar motor HTTP
	cm_engine_stop(_nid);

	// destruir todos os temporizadores, eles deverao ser reconstruidos durante o proximo play
	cm_engine_untimer(_nid, _cname);
	
	// marcar status de pause
	_component.xstatus = 7;
	
	// caso tempo de pause especificado, iniciar timeout
	_mpause = stdlib.sec2ms(_pause);
	if(_mpause>0){
		// pausado aguardando wait
		_component.xstatus = 8;

		// salvar tempo de pausa
		_component.pause = _pause;

		// esperar para iniciar
		_component.jstimer_pause = window.setTimeout(function(){ cm_engine_inside_request(_nid, _cname); }, _mpause);

	}
	// disparar onpause
	cm_event(_nid, _cname, 'onpause');
}


// ------------------------------------------------------------------------------

// controle de tempo

// remover temporizadores
function cm_engine_untimer(_xid, _cname){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)) return;

	if(_component.jstimer_wait) window.clearTimeout(_component.jstimer_wait);
	if(_component.jstimer_interval) window.clearTimeout(_component.jstimer_interval);
	if(_component.jstimer_lifetime) window.clearTimeout(_component.jstimer_lifetime);
	if(_component.jstimer_pause) window.clearTimeout(_component.jstimer_pause);
	if(_component.jstimer_timeout) window.clearTimeout(_component.jstimer_timeout);
}

/*
Controle de timeout
	- nid: id do processo
	- act: 0=parar, 1=iniciar, 2=verificar
	
*/
function cm_engine_inside_timeout(__nid, __cname, __act){
	var _nid = (__nid);
	var _act = (__act);
	var _cname = (__cname);
	cm_engine_timeout(_nid, _cname, _act);
}

// analise de timeout
function cm_engine_timeout(_nid, _cname, _act){
	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)) return;

	// parar
	if(_component.jstimer_timeout) window.clearTimeout(_component.jstimer_timeout);
	
	// parar e pronto!
	if(!_act) return;

	var _wtimeout = stdlib.sec2ms(_component.timeout);
	var _chkinterval = false;
	switch(_act){
		case 1:
			// iniciar
			if(_wtimeout>0)
				_component.jstimer_timeout = window.setTimeout(function(){ cm_engine_inside_timeout(_nid, _cname, 2); }, _wtimeout);

			break;
		case 2:
			// quando chega aqui, é porque ja ultrapassou o timeout
			// pois a parte de status=4 do XHR finaliza o timeout automaticamente

			_component.stats.timeout++;
			cm_engine_globals.stats.timeout++;

			// parar o motor, a resposta nao interessa mais
			cm_engine_stop(_nid);

			// tentar novamente pela .retries
			if(cm_engine_retry(_nid)){
				// tentar novamente
				var _ret = cm_event(_nid, _cname, 'onretry', true);
				if(_ret){
					// nao executar interval, o reply do proximo motor se encarregará disso
					_chkinterval = false;
					cm_engine_request(_nid, _cname);
				}else{
					// verificar necessidade de executar interval
					_chkinterval = true;
				}

			}else{
				// incapaz de tentar novamente
				// evento ontimeout
				cm_event(_nid, _cname, 'ontimeout');

				// verificar necessidade de executar interval
				_chkinterval = true;

			}

			// verificar possibilidade de play em interval
			if(_chkinterval) cm_engine_interval(_nid, _cname);

			break;
	}

}


/* verificacao de repeticao ---------------------------------------------------- */

// verificar se é possivel fazer repeticao da requisicao
function cm_engine_retry(_nid, _cname){

//DEBUG   stdlib.logit("Retry start on "+_nid);

	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)){
		//DEBUG   stdlib.logit("Retry failure, component not found on "+_nid);

		return;
	}

	// se retries desativado, retornar false
	if(!_component.retries){
		return(false);
	}
	_component.stats.retries++;

	if(_component.stats.retries >= _component.retries){
		// atingiu limite de tentativas

		// contador global
		cm_engine_globals.stats.maxretries++;
		
		// zerar contador local
		_component.stats.retries = 0;
		
		// verificar autolimpeza
		cm_engine_autoclean(_nid, _cname);
		
		return(false);
	}else{
		// incrementar tentativas
		_component.stats.retries++;
		cm_engine_globals.stats.retries++;

		// nao ultrapassou, permitir repeticao
		return(true);
	}

}


/* inicia cronometro para gerenciamento de intervalo entre pedidos */
function cm_engine_interval(_xid, _cname){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)) return;
	var _ac;

	//DEBUG  stdlib.logit("INTERVAL start on "+_nid+" interval="+_component.interval+" repeat="+_component.repeat);

	// exterminar intervalo existente
	if(_component.jstimer_interval) window.clearTimeout(_component.jstimer_interval);

	// analise de evento onrepeatover
	if(_component.repeat && (_component.repeat == _component.stats.replies)){
		// evento ao atingir repeat limit
		//DEBUG  stdlib.logit("INTERVAL OVER repeated="+_component.repeat+" replies="+_component.stats.replies);
		cm_event(_nid, _cname, 'onrepeatover');			
	}

	// analise de motor auto-limpavel, retorna >= 1 se o componente foi destruido
	_ac = cm_engine_autoclean(_nid, _cname);
	if(_ac) return;

	// tempo da proxima solicitacao
	var _itime = stdlib.sec2ms(_component.interval);

	// analise de interval ativo
	if(_itime > 0){
		// analise de vezes que foi executado quando repeat presente
		if(!_component.repeat || (_component.repeat > _component.stats.replies)){
			// solicitar nova criacao do motor!
			// esperar para iniciar
			_component.jstimer_interval = window.setTimeout(function(){ cm_engine_inside_request(_nid, _cname); }, _itime);
		}
	//}else{
		//DEBUG  stdlib.logit("INTERVAL itime ERROR");
	}

	
}




























// ------------------------------------------------------------------------------

	function cm_engine_inside_xhr_reply(__xid, __cname){
		var _xid = (__xid);
		var _cname = (__cname);
		cm_engine_xhr_reply(_xid, _cname);
	}

	/* retorno de objeto xhr dinamico */
	function cm_engine_xhr_reply(_xid, _cname){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		//@DEBUG-START
		//DEBUG stdlib.logit("Reply start on ("+_xid+", "+_cname+")");
		//@DEBUG-END

		// obter componente
		var _component = cm_getcomponent(_nid, _cname);
		if('object' != typeof(_component)) return false;

		//DEBUG stdlib.logit("cm_engine_xhr_reply("+_xid+", "+_cname+") continue 1");

		// analise de motor zumbi
		if(!cm_anchored(_component)){
			// para motor
			_component.xstatus = 11;	// sem ancora
			_component.xhttp.onreadystatechange=false;
			cm_engine_stop(_nid, _cname);

			_component.errno = 20001;

			//@DEBUG-START
			//DEBUG stdlib.logit("cm_engine_xhr_reply("+_xid+"["+typeof(_xid)+"], cname="+_cname+") anchored failure");
			//@DEBUG-END

			// abortar continuacao
			return false;
		}

		//DEBUG stdlib.logit("cm_engine_xhr_reply("+_xid+", "+_cname+") continue 2");

		// motor assassinado previamente
		if('object'!=typeof(_component.xhttp)){
			_component.xstatus = 12;	// motor parado em transito

			_component.errno = 20002;
			//@DEBUG-START
			//DEBUG stdlib.logit("cm_engine_xhr_reply("+_xid+"["+typeof(_xid)+"], cname="+_cname+") engine failure");
			//@DEBUG-END

			return;
		}

		//DEBUG stdlib.logit("cm_engine_xhr_reply("+_xid+", "+_cname+") continue 3");

		// * Iniciar tratamento do retorno
		var _rs = _component.xhttp.readyState;
		var http_status = 0;
		_component.xhttp.xstatus = _rs;

		// atualizar ultima resposta do xhttp
		_component.lastreply = stdlib.microtime();

		// invocar evento de alteracao de status, reposta FALSE do programador aborta a continuacao
		if(!cm_event(_nid, _cname, 'onstatuschange', true)){
			_component.xhttp.xstatus = 6;
			_component.errno = 20003;
			//@DEBUG-START
			//DEBUG stdlib.logit("cm_engine_xhr_reply("+_xid+"["+typeof(_xid)+"], cname="+_cname+") onstatuschange aborted");
			//@DEBUG-END

			return;
		}

		//DEBUG stdlib.logit("cm_engine_xhr_reply("+_xid+", "+_cname+") continue 4 FINAL rs="+_rs);


		// processar resposta
		// 0 - unset
		// 1 - prepare
		// 2 - follow headers
		// 3 - receive start
		// 4 - body done
		switch(_rs){
			case 0:
			case 1:
			case 2:
			case 3:
				return;
				break;
			case 4:	// corpo do documento recebido


				// servidor respondeu
				_component.stoptime = stdlib.microtime();
				_component.ping = _component.stoptime - _component.playtime;

				// finalizar cronometro de timeout e
				// finalizar todos os cronometros
				cm_engine_untimer(_nid, _cname);


				// -~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~
				// processar protocolo HTTP - status da resposta
				http_status = _component.xhttp.status;
				_component.http_status = stdlib.unlink(http_status);

				//@DEBUG-START
				//stdlib.logit("REPLIED ("+_xid+") ping="+_component.ping+" status="+http_status);
				//@DEBUG-END

				// analise de resposta recebida com sucesso
				if(http_status==200){
					var _process_data = true;
					
					// avaliar alteracao de dados
					if(_component.modified){
						// comparar textos
						if(_component.content==_component.xhttp.responseText)
							_process_data = false;
					}

					// destruir dados temporarios
					_component.tdata = false;

					// contar respostas apenas quando atendidas com sucesso
					_component.stats.replies++;
					//cm_engine_globals.stats.replies++;

					// executar processamento dos dados recebidos
					if(_process_data){
						// analise por tipo de dado desejado
						switch(_component.datatype){
							case 'json':
								_component.json = {};
								if(_component.xhttp.responseText!=''){
									try {
										_component.json = stdlib.json_parser(_component.xhttp.responseText);
									} catch(e){
										_component.json = {};
										_component.content = _component.xhttp.responseText;
									}
								}
								break;
							case 'xml':
								_component.xml = _component.xhttp.responseXML;
								break;
							case 'integer':
								_component.integer = stdlib.toint(_component.xhttp.responseText);
								break;
							case 'float':
								_component.float = stdlib.tofloat(_component.xhttp.responseText);
								break;
							case 'xhr':
								break;
							default:
								// texto html/text
								_component.datatype = 'html';
								break;
						}
						
						// armazenar o texto em modos html e com verificacao de modified
						if(_component.modified ||
							_component.datatype == 'html' || _component.datatype == 'xhr' || _component.datatype == 'text')
							_component.content = _component.xhttp.responseText;

						// evento mestre de recepcao de dados
						// - ANTES DE JRPC:
						// cm_engine_reply(_nid, _cname);
					}

					// preencher DOMID com o conteudo obtido do site
					if(_component.inner)
						if(_component.domid!='')
							if(_process_data)
								stdlib.set_html(_component.domid, _component.xhttp.responseText);
							//-
						//-
					//-
					// codigo RPC javascript
					if(_process_data)
						if(_component.exec)
							stdlib.js_run(_component.xhttp.responseText);

					// funcao de reply do componente - apos implementacao de JRPC
					if(_process_data)
						cm_engine_reply(_nid, _cname);
					//-

					// status de solicitacao atendida
					_component.xstatus = 5;
				
				// if = 200
				}else{
					// resposta invalida no ponto de vista da informacao
					_component.xstatus = 10;
					// reportar erro
					if(stdlib.isfunction(_component.onerror)) _component.onerror(_nid, http_status, 'http_error');
				}
				// analise de funcoes para tratamento por tipo de resposta
				cm_engine_statuscode(_nid, _cname, http_status);

				// -~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~

				// aniquilar motor encerrado
				cm_engine_stop(_nid, _cname);

				// processamento de interval
				cm_engine_interval(_nid, _cname);

				break;
		}
	}



// analisar eventos globais cadastrados pelo codigo
function cm_engine_statuscode(_nid, _cname, _status){
	var _fnc;
	if('function'==typeof(cm_engine_globals.statuscode[_status])){
		_fnc = cm_engine_globals.statuscode[_status];
		_fnc(_nid, _cname, _status);
	}
}


// analiquilar componente desnecessario?
// retorno:
//		1-x		-	componente nao existe ou nao existe mais
//		0		-	componente permanece existindo
//
function cm_engine_autoclean(_xid, _cname){
	var _nid = _xid;
	var _do = 0;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	// obter componente
	var _component = cm_getcomponent(_nid, _cname);
	if('object' != typeof(_component)) return 1;

	// testar ancoragem do componente
	if(!cm_anchored(_component)) _do = 1;

	if(!_do && _component.cleanup)
		_do =
		(_component.interval ?
			(_component.repeat && _component.stats.replies >= _component.repeat?
				2
			:
				0
			)
		:
			(
			_component.stats.replies ?
				3
			:
				(
				_component.stats.retries >= _component.retries ?
					4
				:
					0
				)
			)
		);
	if(_do){
		// componente perdeu utilizada, extermina-lo
		cm_engine_stop(_nid);
		cm_clean(_nid, _cname);
		return(_do);
	}
	return(0);
}

// ***************************** Funcoes de manutencao e sanatizacao *********************************

// analisa se o componente perdeu o domid ou objeto de componente
function cm_checkup(_xid, _cname){
	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)) return false;

	// analise do domid
	if(_component.domid != '' && !document.getElementById(_component.domid)) return false;

	// componente ativo
	return true;
}

// destruir slot de um componente consultando evento ondestroy
function cm_destroy(_xid, _cname){
	cm_clean((_xid), (_cname), true);
}

// funcao final de destruicao de um slot
function cm_clean(_xid, _cname, _do_destroy){
	var _x;
	var _do = true;
	if('undefined'==typeof(_do_destroy)) _do_destroy = false;

	var _nid = _xid;
	if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

	var _component = cm_getcomponent(_nid, _cname);
	if('object'!=typeof(_component)) return false;

	// em caso de consulta do evento ondestroy
	if(_do_destroy && 'function'==typeof(_component['ondestroy'])){
		_do = _component.ondestroy(_nid);
		if('undefined'==typeof(_do)) _do = true;
	}
	if(!_do) return false;

	// limpar propriedades
	for(var _x in _component) _component[_x] = false;

	// Localizar funcao de limpeza do componente
	if('function'==typeof(cm_component_clean_callbacks[_cname])){
		var _component_clean_fnc = cm_component_clean_callbacks[_cname];
		//stdlib.logit("cm_clean callback found");
		_component_clean_fnc(_nid);
	}
	cm_cleanup(_cname);
	return(true);
}

function cm_autoclean(_xid, _cname, _do_destroy){
	cm_clean(_xid, _cname, _do_destroy);
}

// else{
// 	// Encontrar no modo antigo
// 	// destruir slot e garantir limpeza do controle principal de componentes
// 	switch(_cname){
	// case 'jchart': jchart_list[_nid]=false; break;
	// case 'jframe': jframe_list[_nid]=false; break;
	// case 'jframe_frm': jframe_frm_list[_nid]=false; break;
	// case 'jmainmenu': jmainmenu_list[_nid]=false; break;
	// case 'jgauge': jgauge_list[_nid]=false; break;
	// case 'jmap': jmap_list[_nid]=false; break;
	// case 'jprogress': jprogress_list[_nid]=false; break;
	// case 'jslider': jslider_list[_nid]=false; break;
	// case 'jsmenu': jsmenu_list[_nid]=false; break;
	// case 'jstab': jstab_list[_nid]=false; break;
	// case 'jstab_tabs': jstab_tabs_list[_nid]=false; break;
	// case 'jstree': jstree_list[_nid]=false; break;
	// case 'jsched': jsched_list[_nid]=false; break;
	// case 'jgrid': jgrid_list[_nid]=false; break;
	// case 'jitem': jitem_list[_nid]=false; break;
	// case 'jline': jline_list[_nid]=false; break;
	// case 'jpage': jpage_list[_nid]=false; break;
	// case 'jwtable': jwtable_list[_nid]=false; break;
	// case 'uajax': uajax_list[_nid]=false; break;
	// case 'jrpc': jrpc_list[_nid]=false; break;
	// case 'ubuttons': ubuttons_list[_nid]=false; break;
	// case 'udialog': udialog_list[_nid]=false; break;
	// case 'uform': uform_list[_nid]=false; break;
	// case 'uform_select': uform_select_list[_nid]=false; break;
	// case 'uform_input': uform_input_list[_nid]=false; break;
	// case 'unotify': unotify_list[_nid]=false; break;
	// case 'wide': wide_list[_nid]=false; break;
	// case 'glib': glib_list[_nid]=false; break;
	// case 'loopback': loopback_list[_nid]=false; break;
//}
//}

// limpar motores fantasmas
function cm_cleanup(_cname){

	// Localizar funcao de limpeza da lista de objetos do componente
	if('function'==typeof(cm_component_cleanup_callbacks[_cname])){
		var _component_cleanup_fnc = cm_component_cleanup_callbacks[_cname];
		_component_cleanup_fnc();

	}
}

//else{
// Modo antigo
// Destruir slot e garantir limpeza do controle principal de componentes
//switch(_cname){
	// case 'jchart': if(!stdlib.objcountobj(jchart_list)) jchart_list = {}; break;
	// case 'jframe': if(!stdlib.objcountobj(jframe_list)) jframe_list = {}; break;
	// case 'jframe_frm': if(!stdlib.objcountobj(jframe_frm_list)) jframe_frm_list = {}; break;
	// case 'jmainmenu': if(!stdlib.objcountobj(jmainmenu_list)) jmainmenu_list = {}; break;
	// case 'jgauge': if(!stdlib.objcountobj(jgauge_list)) jgauge_list = {}; break;
	// case 'jmap': if(!stdlib.objcountobj(jmap_list)) jmap_list = {}; break;
	// case 'jprogress': if(!stdlib.objcountobj(jprogress_list)) jprogress_list = {}; break;
	// case 'jslider': if(!stdlib.objcountobj(jslider_list)) jslider_list = {}; break;
	// case 'jsmenu': if(!stdlib.objcountobj(jsmenu_list)) jsmenu_list = {}; break;
	// case 'jstab': if(!stdlib.objcountobj(jstab_list)) jstab_list = {}; break;
	// case 'jstab_tabs': if(!stdlib.objcountobj(jstab_tabs_list)) jstab_tabs_list = {}; break;
	// case 'jstree': if(!stdlib.objcountobj(jstree_list)) jstree_list = {}; break;
	// case 'jsched': if(!stdlib.objcountobj(jsched_list)) jsched_list = {}; break;
	// case 'jgrid': if(!stdlib.objcountobj(jgrid_list)) jgrid_list = {}; break;
	// case 'jitem': if(!stdlib.objcountobj(jitem_list)) jitem_list = {}; break;
	// case 'jline': if(!stdlib.objcountobj(jline_list)) jline_list = {}; break;
	// case 'jpage': if(!stdlib.objcountobj(jpage_list)) jpage_list = {}; break;
	// case 'jwtable': if(!stdlib.objcountobj(jwtable_list)) jwtable_list = {}; break;
	// case 'uajax': if(!stdlib.objcountobj(uajax_list)) uajax_list = {}; break;
	// case 'jrpc': if(!stdlib.objcountobj(jrpc_list)) jrpc_list = {}; break;
	// case 'ubuttons': if(!stdlib.objcountobj(ubuttons_list)) ubuttons_list = {}; break;
	// case 'udialog': if(!stdlib.objcountobj(udialog_list)) udialog_list = {}; break;
	// case 'uform': if(!stdlib.objcountobj(uform_list)) uform_list = {}; break;
	// case 'uform_select': if(!stdlib.objcountobj(uform_select_list)) uform_select_list = {}; break;
	// case 'uform_input': if(!stdlib.objcountobj(uform_input_list)) uform_input_list = {}; break;
	// case 'unotify': if(!stdlib.objcountobj(unotify_list)) unotify_list = {}; break;
	// case 'wide': if(!stdlib.objcountobj(wide_list)) wide_list = {}; break;
	// case 'glib': if(!stdlib.objcountobj(glib_list)) glib_list = {}; break;
	// case 'loopback': if(!stdlib.objcountobj(loopback_list)) loopback_list = {}; break;
//}
//}


//========================================================================================================================
//========================================================================================================================
//========================================================================================================================


	// componente de testes
	loopback_list = {};
	function loopback_reply(_nid, _json){
		//	stdlib.logit(stdlib.debugobj(_json));
	}


	// Reiniciar lista vazia na ausencia de componentes
	function loopback_cleanup(_nid){
		if(!stdlib.objcountobj(loopback_list)) loopback_list = {};
	}

	// Limpar registro do componente
	function loopback_clean(_nid){
		if('undefined'!=typeof(loopback_list[_nid])) loopback_list[_nid] = false;
	}

	// Obter objeto do componente
	function loopback_component_get(_nid){
		if('object'==typeof(loopback_list[_nid])) return loopback_list[_nid];
		return false;
	}


	// Registrar funcoes de callback
	cm_register_object_callback('loopback', loopback_component_get);
	cm_register_reply_callback('loopback', loopback_reply);
	cm_register_clean_callback('loopback', loopback_clean);
	cm_register_cleanup_callback('loopback', loopback_cleanup);


//========================================================================================================================
//========================================================================================================================
//========================================================================================================================




