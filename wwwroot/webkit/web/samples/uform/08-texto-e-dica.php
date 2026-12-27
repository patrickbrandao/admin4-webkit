<?php
	// @title: Texto e dica (uform_text)
	// @description: Subcomponente uform_text para instruções, atalhos e rótulos gerenciáveis por ID nas variantes hint, mono, pill e atualização dinâmica via uform_text_set().
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _step = 0;
	var _msgs = [ 'Pronto para envio', 'Na fila (1)', 'Processando...', 'Concluído' ];

	// 1. dica de atalho (variant: 'hint', tema claro)
	uform_text('utxt_hint', {
		style: 'minui-light',
		variant: 'hint',
		label: 'Queue &#8984;&#8629;'
	});

	// 2. caminho em fonte monospace (variant: 'mono', tema claro)
	uform_text('utxt_mono', {
		style: 'minui-light',
		variant: 'mono',
		label: '~/code/hex'
	});

	// 3. pilula informativa com icone Lucide (variant: 'pill', tema escuro)
	uform_text('utxt_pill', {
		style: 'minui-dark',
		variant: 'pill',
		icon: 'lu:terminal',
		label: 'sessão ativa'
	});

	// 4. texto clicavel atualizado proceduralmente via uform_text_set()
	uform_text('utxt_live', {
		style: 'minui-dark',
		variant: 'muted',
		icon: 'lu:sparkles',
		label: _msgs[0],
		description: 'Clique para alternar o status',
		onclick: function(){
			_step = (_step + 1) % _msgs.length;
			uform_text_set('utxt_live', _msgs[_step]);
			stdlib.set_html('utxt_log', 'uform_text_get("utxt_live") = "' + uform_text_get('utxt_live') + '"');
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; gap:16px; flex-wrap:wrap;">
	<div style="background:#fcfcfb; border:1px solid rgba(0,0,0,0.1); border-radius:14px; padding:18px 20px; min-width:240px; display:flex; flex-direction:column; gap:12px;">
		<div>
			<div style="font-size:11px; color:#85858e; margin-bottom:4px;">1. variant: hint</div>
			<div id="utxt_hint"></div>
		</div>
		<div>
			<div style="font-size:11px; color:#85858e; margin-bottom:4px;">2. variant: mono</div>
			<div id="utxt_mono"></div>
		</div>
	</div>

	<div style="background:#0c0c0e; border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:18px 20px; min-width:240px; display:flex; flex-direction:column; gap:12px;">
		<div>
			<div style="font-size:11px; color:#6a6a70; margin-bottom:4px;">3. variant: pill (com ícone Lucide)</div>
			<div id="utxt_pill"></div>
		</div>
		<div>
			<div style="font-size:11px; color:#6a6a70; margin-bottom:4px;">4. clicável + uform_text_set()</div>
			<div id="utxt_live"></div>
		</div>
	</div>
</div>

<div id="utxt_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
