<?php
	// @title: MinUI: mensagens
	// @description: Estilos minui-light, minui-dark e minui (herda o tema da página) nos tipos info, alert, error e fatal, com os ícones Lucide padrão de cada tipo.
	// @stage: 420
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// mesmos dialogos nos dois temas: so muda a propriedade style
	var _make_buttons = function(_sid, _style){
		ubuttons(_sid, {
			style: _style,
			menu: {
				'info': {
					label: 'Informação', icon: 'info',
					onclick: function(){
						udialog('dlg_minui', {
							style: _style, type: 'info', clear: true,
							title: 'Atualização disponível',
							text: 'A versão 4.2 será instalada na próxima reinicialização.'
						});
					}
				},
				'alert': {
					label: 'Alerta', icon: 'triangle-alert',
					onclick: function(){
						udialog('dlg_minui', {
							style: _style, type: 'alert', clear: true,
							title: 'Disco quase cheio',
							text: 'Restam 3% de espaço livre no volume principal.',
							content: '/dev/sda1: 485 GB usados de 500 GB'
						});
					}
				},
				'error': {
					label: 'Erro', icon: 'circle-x',
					onclick: function(){
						udialog('dlg_minui', {
							style: _style, type: 'error', clear: true,
							title: 'Falha ao salvar',
							text: 'O servidor não respondeu a tempo. Tente novamente.'
						});
					}
				},
				'fatal': {
					label: 'Fatal', icon: 'octagon-x',
					onclick: function(){
						udialog('dlg_minui', {
							style: _style, type: 'fatal', clear: true,
							title: 'Serviço interrompido',
							text: 'O banco de dados foi encerrado de forma inesperada.',
							content: 'Código: DB-5001'
						});
					}
				},
				'denied': {
					label: 'Acesso negado', icon: 'fingerprint',
					onclick: function(){
						udialog('dlg_minui', {
							style: _style, type: 'fatal', clear: true,
							icon: 'fingerprint',
							title: 'Acesso negado',
							text: 'Seu nível de acesso é inferior ao necessário para esta informação.',
							content: 'Seu nível: 20. Nível requerido: 23.'
						});
					}
				}
			}
		});
	};
	_make_buttons('botoes_light', 'minui-light');
	_make_buttons('botoes_dark', 'minui-dark');

	// style 'minui': o tema vem da classe minui_light/minui_dark da pagina
	var _open_inherit = function(_theme){
		document.body.classList.add(_theme);
		udialog('dlg_minui', {
			style: 'minui', type: 'info', clear: true,
			icon: 'palette',
			title: 'Tema herdado',
			text: 'A página está com a classe '+_theme+'.',
			// espera o dialogo sumir (100ms) antes de devolver o tema original
			ondestroy: function(){ window.setTimeout(function(){ document.body.classList.remove(_theme); }, 200); }
		});
	};
	ubuttons('botoes_inherit', {
		style: 'minui-light',
		menu: {
			'light': { label: 'Página clara', icon: 'sun', onclick: function(){ _open_inherit('minui_light'); } },
			'dark': { label: 'Página escura', icon: 'moon', onclick: function(){ _open_inherit('minui_dark'); } }
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="padding: 16px; border-radius: 12px; margin-bottom: 12px; background: #ececea; color: #3f3f46;">
	<p style="margin: 0 0 10px 0;">minui-light</p>
	<div id="botoes_light"></div>
</div>

<div style="padding: 16px; border-radius: 12px; margin-bottom: 12px; background: #26262a; color: #c4c4c9;">
	<p style="margin: 0 0 10px 0;">minui-dark</p>
	<div id="botoes_dark"></div>
</div>

<div style="padding: 16px; border-radius: 12px; background: #ececea; color: #3f3f46;">
	<p style="margin: 0 0 10px 0;">minui (herda o tema da página)</p>
	<div id="botoes_inherit"></div>
</div>

<!-- //@html-end -->
