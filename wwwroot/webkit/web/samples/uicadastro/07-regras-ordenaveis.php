<?php
	// @title: Regras ordenáveis
	// @description: Lista em que a ordem importa: botões só com ícone para ativar, desativar, subir e descer, ordenação por coluna desligada (ordenable false), linha desativada em cinza (rowtemplate) e a regra continua selecionada depois de mudar de posição.
	// @stage: 500
	// Telas de origem: admin4-xrouter, jrpc/vpxmap_assoc.php; admin4-firewall, jrpc/snatv4.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// a posicao no vetor e' a ordem de execucao
	var _rules = [
		{ id: 11, action: 1, source: '192.0.2.0/24', target: 'Qualquer', status: 1, comment: 'Rede da administração' },
		{ id: 12, action: 1, source: '198.51.100.0/25', target: '203.0.113.10', status: 1, comment: 'Servidores para o backup' },
		{ id: 13, action: 0, source: '198.51.100.128/25', target: 'Qualquer', status: 0, comment: 'Laboratório' },
		{ id: 14, action: 2, source: 'Qualquer', target: '203.0.113.0/24', status: 1, comment: 'Registrar o restante' },
		{ id: 15, action: 0, source: 'Qualquer', target: 'Qualquer', status: 1, comment: 'Descartar por padrão' }
	];

	// redesenhar numerando as linhas
	var _draw = function(){
		var _list = {}, _on = 0;
		for(var _i=0; _i<_rules.length; _i++){
			_rules[_i].pos = _i + 1;
			_on += _rules[_i].status;
			_list[_i + 1] = _rules[_i];
		}
		jtable_update('rules_list', _list);
		wide_title('rules', 'Regras de tráfego - total: '+_rules.length+' ativas: '+_on);
	};

	// posicao da regra selecionada, -1 se nenhuma
	var _selected = function(){
		var _sel = jtable_getselect('rules_list');
		for(var _i=0; _i<_rules.length; _i++) if(_sel.count && _rules[_i].id==_sel.value) return _i;
		return -1;
	};
	var _set_status = function(_status){
		var _i = _selected();
		if(_i < 0) return;
		_rules[_i].status = _status;
		_draw();
	};
	var _move = function(_step){
		var _i = _selected();
		if(_i < 0 || !_rules[_i + _step]) return;
		var _rule = _rules.splice(_i, 1)[0];
		_rules.splice(_i + _step, 0, _rule);
		_draw();
	};

	wide('rules', {
		title: 'Regras de tráfego', icon: 'node',
		width: 860, min_width: 500,
		height: 320, min_height: 200,
		html: '<div id="rules_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){
			jstab('rules_tab', {
				style: 'win7',
				tabs: {
					rules: {
						label: 'Regras', icon: 'node-select-child', scroll: false,
						html: stdlib.cut_html('rules_html'),
						onload: function(){

							// sem label: botao so com icone; description vira a dica do mouse
							ubuttons('rules_btns', {
								style: 'win7',
								menu: {
									enable:  { label: '', icon: 'ticked', description: 'Ativar', status: 'disabled', onclick: function(){ _set_status(1); } },
									disable: { label: '', icon: 'cancel-disabled', description: 'Desativar', status: 'disabled', onclick: function(){ _set_status(0); } },
									down:    { label: '', icon: 'smsig-odown', description: 'Descer', status: 'disabled', margin_left: 10, onclick: function(){ _move(1); } },
									up:      { label: '', icon: 'smsig-oup', description: 'Subir', status: 'disabled', onclick: function(){ _move(-1); } },
									remove: {
										label: 'Excluir', icon: 'minus', status: 'disabled', align: 'right',
										onclick: function(){
											var _i = _selected();
											if(_i < 0) return;
											_rules.splice(_i, 1);
											_draw();
										}
									}
								}
							});

							jtable('rules_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'list', selmode: 1, index: 'id', ordenable: false,
								onselect: function(_nid, _value, _count){
									var _on = (_count && _value) ? true : false;
									['enable', 'disable', 'down', 'up', 'remove'].forEach(function(_btn){
										ubuttons_setstatus('rules_btns', _btn, _on);
									});
								},
								rowtemplate: function(_nid, _row_id, _row){
									return (_row.status ? {} : { style: 'background-color:#eee;color:#999;' });
								},
								cols: {
									id: { visible: false },
									pos: { label: 'Ordem', width: 60, align: 'center', show_icon: false },
									action: {
										label: 'Ação', icon: 'magic-simple', width: 110,
										values: { 0: 'Descartar', 1: 'Permitir', 2: 'Registrar' },
										images: { 0: 'exclamation2', 1: 'check-good', 2: 'note' }
									},
									source: { label: 'Origem', icon: 'ip', width: 150 },
									target: { label: 'Destino', icon: 'ip', width: 150 },
									status: {
										label: 'Situação', icon: 'half', width: 110,
										values: { 0: 'Desativada', 1: 'Ativa' },
										images: { 0: 'ball-black', 1: 'ball-green' }
									},
									comment: { label: 'Comentário', icon: 'note' }
								}
							});
							_draw();
						}
					}
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="rules_html">
	<div id="rules_btns" style="position:absolute;top:0px;left:0px;right:0px;height:24px;"></div>
	<div class="jtable_frame" style="top:26px;"><div id="rules_list"></div></div>
</div>

<!-- //@html-end -->
