<?php
	// @title: Cálculo durante o preenchimento
	// @description: O tempo de detecção é recalculado a cada tecla ou movimento do slider. A função fica guardada como propriedade da própria janela e é chamada com wide_var(), sem criar funções globais.
	// @stage: 500
	// Tela de origem: admin4-routing, jrpc/bfd_profile_open.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// executar a funcao guardada na janela
	var _recalc = function(){ wide_var('profile', '_convergence')(); };

	wide('profile', {
		title: 'Perfil de detecção de falhas - padrao', icon: 'metronome',
		width: 560, height: 330,
		resizable: false, scroll: false,
		html: stdlib.cut_html('profile_html'),

		// propriedade criada para esta tela: maior intervalo x tentativas
		_convergence: function(){
			var _values = uform_get('profile_form');
			var _tries = stdlib.toint(_values.multiplier);
			var _ms = stdlib.max(stdlib.toint(_values.tx) * _tries, stdlib.toint(_values.rx) * _tries);
			stdlib.set_html('profile_result', _ms+' ms ('+(_ms / 1000).toFixed(2)+' s)');
			stdlib.getdom('profile_result').style.color = (_ms > 3000 ? '#b00' : '#070');
		},

		onload: function(){
			jstab('profile_tab', {
				style: 'win7',
				tabs: { main: { label: 'Perfil', icon: 'metronome-edit', scroll: false, html: stdlib.cut_html('profile_tab_main') } }
			});
			uform('profile_form', {
				style: 'win7',
				values: { name: 'padrao', passive: 0, tx: 300, rx: 300, multiplier: 3 },
				fields: {
					name: { type: 'text', icon: 'clock-network', width: 300, validation: { optional: false, min: 3, max: 30 } },
					passive: {
						type: 'radio', layout: 'vertical',
						menu: {
							a: { label: 'Iniciar a sessão', icon: 'speaker-volume', value: 0 },
							b: { label: 'Aguardar o vizinho', icon: 'speaker-volume-control-mute', value: 1 }
						}
					},
					tx: { type: 'number', icon: 'clock-arrow', width: 90, validation: { min: 10, max: 60000 }, onkeyup: _recalc, onchange: _recalc },
					rx: { type: 'number', icon: 'clock-back', width: 90, validation: { min: 10, max: 60000 }, onkeyup: _recalc, onchange: _recalc },
					multiplier: { type: 'slider', width: 300, min: 2, max: 50, interval: 1, postext: 'x', onslider: _recalc, onchange: _recalc },
					_s: { domid: 'profile_submit', type: 'submit', label: 'Salvar', icon: 'save', style: 'win7' }
				},
				dataset: { url: '/web/samples/uiconfig/json-uiconfig.php', data: { console: 'save' } },
				onsetreply: function(_nid, _json){ if(_json.success) wide_close('profile'); }
			});
			_recalc();
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="profile_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:28px;"><div id="profile_tab"></div></div>
	<div style="position:absolute;bottom:0px;height:24px;left:0px;right:0px;"><div id="profile_submit" style="float:right;"></div></div>
	<div id="profile_tab_main">
		<table width="100%" cellpadding="5">
			<tr><td width="36%" height="4"></td><td></td></tr>
			<tr><td align="right">Nome:</td><td><div id="profile_form_name"></div></td></tr>
			<tr><td align="right" valign="top">Comportamento:</td><td><div id="profile_form_passive"></div></td></tr>
			<tr><td align="right">Intervalo de envio (ms):</td><td><div id="profile_form_tx"></div></td></tr>
			<tr><td align="right">Intervalo de recepção (ms):</td><td><div id="profile_form_rx"></div></td></tr>
			<tr height="36"><td align="right">Tentativas:</td><td><div id="profile_form_multiplier"></div></td></tr>
			<tr><td align="right">Tempo de detecção:</td><td><b id="profile_result"></b></td></tr>
		</table>
	</div>
</div>

<!-- //@html-end -->
