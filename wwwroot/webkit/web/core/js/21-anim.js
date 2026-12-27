/* funcoes para prover animacao ao alterar propriedades css */
// requer stdlib


anim = {};

// ativar efeitos
anim.status = true;

// efetuar desaparecimento de um elemento
anim.fade = function(_domid, _opt){
	if(!anim.status) return(false);

	// propriedades da animacao FADE
	var _prop = stdlib.objjoin(_opt, {
		status: 0,			// 2=desaparecer, 1=aparecer
		time: 5000,			// tempo em ms
		value: 0,			// valor corrente
		start: 100,			// alpha inicial
		end: 0,				// alpha final
		timeleft: 0,		// tempo restante para finalizar execucao
		drop: true,			// deletar DOM apos atingir final?
		ondrop: false,		// funcao a executar quando destruir o elemento
		_st: 0				// identificador do setTimeout
	});
	_prop.value = (_prop.start);
	
	// nao tolerar incoerencias
	if(_prop.start == _prop.end || _prop.time < 10) return(false);

	// determinar direcao
	_prop.status = (_prop.start > _prop.end ? 2 : 1);
	
	var _xnode = document.getElementById(_domid);
	if(_xnode == null) return(false);

	// impedir corrente duplicada de eventos soltos
	if('object'==typeof(_xnode._fade) && _xnode._fade._st) window.clearTimeout(_xnode._fade._st);

	// inicializar efeito
	_xnode._fade = _prop;

	// iniciar
	var _utime = new Date().getTime();

	// alpha inicial
	anim.__alpha(_xnode, _xnode._fade.start);
	_xnode._fade.timeleft = _xnode._fade.time;
	_xnode._fade._st = window.setTimeout(function(){ anim._fade(_domid, _utime); }, 33);

	return(true);
}

// funcao in-loop para executar face
anim._fade = function(_domid, _last_utime){
	var _xnode = document.getElementById(_domid);
	if(_xnode == null) return;

	// tempo atual
	var _utime = new Date().getTime();
	
	// tempo percorrido - normalmente o tempo setado na funcao
	var _elapsed_ms = (_utime - _last_utime);

	// se o tempo restante for menor que o intervalo, concluir valor de .end e abortar continuacao
	if(_xnode._fade.timeleft <= _elapsed_ms){
		// aplicar valor final
		_xnode._fade.value = Math.round(_xnode._fade.end);
		_xnode._fade.status = 3;
	}else{
		// calcular valor desse ciclo
		// decrementar tempo restante
		_xnode._fade.timeleft -= _elapsed_ms;
	
		var _remain_proporc = (_xnode._fade.timeleft / _xnode._fade.time);
		if(_xnode._fade.status == 1) _remain_proporc = 1 - _remain_proporc;

		_xnode._fade.value = Math.round(_remain_proporc * 100);
	}

	// analise de termino
	if(_xnode._fade.status==2 && _xnode._fade.value <= _xnode._fade.end) _xnode._fade.status=3;
	if(_xnode._fade.status==1 && _xnode._fade.value >= _xnode._fade.end) _xnode._fade.status=3;
	
	//_xnode.style.opacity = (_xnode._fade.value? _xnode._fade.value / 100 : '0');
	//_xnode.style.filter = 'alpha(opacity = ' + (_xnode._fade.value) + ')';
	anim.__alpha(_xnode, _xnode._fade.value);

	// limpar o setTimeout anterior, se concorrente
	if(_xnode._fade._st) window.clearTimeout(_xnode._fade._st);
	
	if(_xnode._fade.status==3){
		if(_xnode._fade.drop) stdlib.domdelete(_domid);
		if('function'==typeof(_xnode._fade.ondrop)) _xnode._fade.ondrop();
		return;
	}
	_xnode._fade._st = window.setTimeout(function(){ anim._fade(_domid, _utime); }, 33);

}



// funcao para piscar elemento
anim.blink = function(_domid, _opt){
	if(!anim.status) return(false);

	// propriedades da animacao FADE
	var _prop = stdlib.objjoin(_opt, {
		repeat: 60,			// numero de piscadas
		interval: 200,		// intervalo entre piscadas, em ms
		light: 100,			// alpha iluminado
		dark: 50,			// alpha apagado
		value: 0,			// valor de alpha atual para comparar e alternar
		count: 0,			// contador de blinks
		drop: true,			// deletar DOM apos atingir final?
		_st: 0				// identificador do setTimeout
	});
	_prop.value = (_prop.start);
	
	// nao tolerar incoerencias
	if(_prop.light == _prop.dark || _prop.interval < 100) return(false);
	_prop.value = _prop.light;

	var _xnode = document.getElementById(_domid);
	if(_xnode == null) return(false);

	// inicializar efeito
	_xnode._blink = _prop;

	// alpha inicial
	anim.__alpha(_xnode, _xnode._blink.value);

	// limpar o setTimeout anterior, se concorrente
	if(_xnode._blink._st) window.clearTimeout(_xnode._blink._st);
	_xnode._blink._st = window.setTimeout(function(){ anim._blink(_domid); }, _xnode._blink.interval);

	return(true);
}
anim._blink = function(_domid){
	var _xnode = document.getElementById(_domid);
	if(_xnode == null) return;
	_xnode._blink.count++;
	if(_xnode._blink.value == _xnode._blink.light){
		_xnode._blink.value = _xnode._blink.dark;
	}else{
		_xnode._blink.value = _xnode._blink.light;
	}
	anim.alpha(_domid, _xnode._blink.value);
	if(_xnode._blink.count && _xnode._blink.count >= (_xnode._blink.repeat*2)){
		// abortar
		return;
	}
	// continuar
	if(_xnode._blink._st) window.clearTimeout(_xnode._blink._st);
	_xnode._blink._st = window.setTimeout(function(){ anim._blink(_domid); }, _xnode._blink.interval);

}






// -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- alterar tamanho -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=

// efetuar desaparecimento de um elemento
anim.width = function(_domid, _opt){
	if(!anim.status) return(false);

	// propriedades da animacao FADE
	var _prop = stdlib.objjoin(_opt, {
		status: 0,			// 2=diminuir, 1=aumentar
		time: 5000,			// tempo em ms
		value: 0,			// valor corrente
		start: 10,			// alpha inicial
		end: 100,			// alpha final
		timeleft: 0,		// tempo restante para finalizar execucao
		drop: true,			// deletar DOM apos atingir final?
		ondrop: false,		// funcao a executar quando destruir o elemento
		_st: 0				// identificador do setTimeout
	});
	_prop.value = (_prop.start);

	// nao tolerar incoerencias
	if(_prop.start == _prop.end || _prop.time < 10) return(false);

	// determinar direcao
	_prop.status = (_prop.start > _prop.end ? 2 : 1);
	
	var _xnode = document.getElementById(_domid);
	if(_xnode == null) return(false);

	// impedir corrente duplicada de eventos soltos
	if('object'==typeof(_xnode._width) && _xnode._width._st) window.clearTimeout(_xnode._width._st);

	// inicializar efeito
	_xnode._width = _prop;

	// iniciar
	var _utime = new Date().getTime();

	// alpha inicial
	anim.__width(_xnode, _xnode._width.start);
	_xnode._width.timeleft = _xnode._width.time;
	_xnode._width._st = window.setTimeout(function(){ anim._width(_domid, _utime); }, 33);

	return(true);
}

// funcao in-loop para executar face
anim._width = function(_domid, _last_utime){
	var _xnode = document.getElementById(_domid);
	if(_xnode == null) return;

	// tempo atual
	var _utime = new Date().getTime();
	
	// tempo percorrido - normalmente o tempo setado na funcao
	var _elapsed_ms = (_utime - _last_utime);

	// se o tempo restante for menor que o intervalo, concluir valor de .end e abortar continuacao
	if(_xnode._width.timeleft <= _elapsed_ms){
		// aplicar valor final
		_xnode._width.value = Math.round(_xnode._width.end);
		_xnode._width.status = 3;
	}else{
		// calcular valor desse ciclo
		// decrementar tempo restante
		_xnode._width.timeleft -= _elapsed_ms;
	
		var _remain_proporc = (_xnode._width.timeleft / _xnode._width.time);
		if(_xnode._width.status == 1) _remain_proporc = 1 - _remain_proporc;

		_xnode._width.value = Math.round(_remain_proporc * 100);
	}

	// analise de termino
	if(_xnode._width.status==2 && _xnode._width.value <= _xnode._width.end) _xnode._width.status=3;
	if(_xnode._width.status==1 && _xnode._width.value >= _xnode._width.end) _xnode._width.status=3;
	
	//_xnode.style.opacity = (_xnode._width.value? _xnode._width.value / 100 : '0');
	//_xnode.style.filter = 'alpha(opacity = ' + (_xnode._width.value) + ')';
	//stdlib.logit("width set="+_xnode._width.value);
	anim.__width(_xnode, _xnode._width.value);

	// limpar o setTimeout anterior, se concorrente
	if(_xnode._width._st) window.clearTimeout(_xnode._width._st);
	
	if(_xnode._width.status==3){
		if(_xnode._width.drop) stdlib.domdelete(_domid);
		if('function'==typeof(_xnode._width.ondrop)) _xnode._width.ondrop();
		return;
	}
	_xnode._width._st = window.setTimeout(function(){ anim._width(_domid, _utime); }, 13);

}







// -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- Funcoes diretas -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=

// definir alpha de um nó
anim.alpha = function(_domid, _perc){
	var _xnode = document.getElementById(_domid);
	if(_xnode==null) return;
	_xnode.style.opacity = (_perc? _perc / 100 : '0');
	_xnode.style.filter = 'alpha(opacity = ' + (_perc) + ')';
}
// definir alpha de um objeto dom
anim.__alpha = function(_xnode, _perc){
	_xnode.style.opacity = (_perc? _perc / 100 : '0');
	_xnode.style.filter = 'alpha(opacity = ' + (_perc) + ')';

}

// alterar largura
anim.__width = function(_xnode, _w){
	_xnode.style.width = _w+'px';
}







