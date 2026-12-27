<?php
	// @title: Estilo minui-dark
	// @description: Menu suspenso MinUI no tema escuro: ancorado num botão e aberto com o botão direito na posição do mouse.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// itens com icone, separador e um sem icone
	var _items = function(){
		return {
			abrir: { label: 'Abrir', icon: 'external-link' },
			editar: { label: 'Editar', icon: 'pencil' },
			copiar: { label: 'Copiar endereço' },
			remover: { label: 'Remover', icon: 'trash-2', separator: 'before' }
		};
	};
	var _click = function(_nid, _id, _obj){
		stdlib.set_html('jsm_log', 'escolhido: ' + _id + ' (' + _obj.label + ')');
	};

	// 1. ancorado no botao
	ubuttons('jsm_button', {
		style: 'minui-dark',
		menu: {
			acoes: {
				label: 'Ações', icon: 'ellipsis',
				onclick: function(_bnid, _bid, _bobj){
					jsmenu('jsm_anchor', {
						style: 'minui-dark', icon_prefix: 'lu',
						position: _bobj.domid, align: 'left', valign: 'bottom',
						menu: _items(), onclick: _click
					});
				}
			}
		}
	});

	// 2. na posicao do mouse, com o botao direito
	document.getElementById('jsm_area').oncontextmenu = function(){
		jsmenu('jsm_context', {
			style: 'minui-dark', icon_prefix: 'lu',
			position: 'mouse',
			menu: _items(), onclick: _click
		});
		return false;
	};

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-grid">
	<div class="demo-card demo-dark">
		<p class="demo-label">Ancorado no botão</p>
		<div id="jsm_button" style="min-height: 160px;"></div>
	</div>
	<div class="demo-card demo-dark">
		<p class="demo-label">Na posição do mouse</p>
		<div id="jsm_area" style="display: flex; align-items: center; justify-content: center; height: 160px; border: 1px dashed #98a2b3; border-radius: 8px; font-size: 13px;">Clique aqui com o botão direito</div>
	</div>
</div>
<div class="demo-output" id="jsm_log">Abra um menu e escolha um item.</div>

<!-- //@html-end -->
