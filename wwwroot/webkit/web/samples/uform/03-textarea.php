<?php
	// @title: Área de texto (textarea)
	// @description: Variações de uform_input com type:'textarea': estilo clássico (me), tema minui-light com evento oninput e tema minui-dark com atalho Cmd/Ctrl+Enter.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// 1. textarea classico (me)
	uform_input('ta_me', {
		style: 'me',
		type: 'textarea',
		width: 320,
		height: 70,
		resize: false,
		placeholder: 'Observações gerais...',
		oninput: function(_nid, _val){
			stdlib.set_html('ta_log', '[me] ' + _val.length + ' caracteres');
		}
	});

	// 2. textarea no tema minui-light (dentro de um poco claro)
	uform_input('ta_light', {
		style: 'minui-light',
		type: 'textarea',
		resize: false,
		placeholder: 'Digite sua mensagem (oninput)...',
		oninput: function(_nid, _val){
			stdlib.set_html('ta_log', '[minui-light] ' + _val.length + ' caracteres');
		}
	});

	// 3. textarea no tema minui-dark com envio por Cmd+Enter / Ctrl+Enter
	uform_input('ta_dark', {
		style: 'minui-dark',
		type: 'textarea',
		resize: false,
		placeholder: 'Escreva e pressione Cmd/Ctrl + Enter...',
		onkeydown: function(_nid, _val, _ev){
			if(_ev && _ev.keyCode == 13 && (_ev.metaKey || _ev.ctrlKey)){
				stdlib.set_html('ta_log', '[minui-dark] enviado via atalho: "' + stdlib.htmlentities(_val) + '"');
				uform_input_set(_nid, '');
				return false;
			}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; flex-direction:column; gap:16px; max-width:360px;">
	<div>
		<div style="font-size:11px; color:#666; margin-bottom:4px;">1. Clássico (style: me)</div>
		<div id="ta_me"></div>
	</div>

	<div style="background:#f3f3f1; border:1px solid rgba(0,0,0,0.08); border-radius:14px; height:96px; display:flex;">
		<div id="ta_light"></div>
	</div>

	<div style="background:#1a1a1d; border:1px solid rgba(255,255,255,0.08); border-radius:14px; height:96px; display:flex;">
		<div id="ta_dark"></div>
	</div>
</div>

<div id="ta_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
