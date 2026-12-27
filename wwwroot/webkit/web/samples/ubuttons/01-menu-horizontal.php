<?php
	// @title: Menu horizontal
	// @description: Barras de menu alinhadas à direita nos estilos nuva, jadm e web, com evento onclick geral.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	ubuttons('sampledev1', {
		style: 'nuva',
		align: 'right',
		menu: {
			mq: {label: 'SOFTWARES', icon: 'server' },
			mt: {label: 'SERVICES', icon: 'userver-net' },
			me: {label: 'PRODUCTS', icon: 'hosts-net' },
			ms: {label: 'SUPPORT', icon: 'mail-upload' },
			//mu: {label: 'Suporte', icon: 'flask' },
			//mc: {label: 'Contato', icon: 'mailbox-in' },
			//mm: {label: 'Meu cadastro', icon: 'contact-blue' }
		},
		onclick: function(nid, btn_id, btn_obj){
			stdlib.debug("Click REMOTE nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
		}
	});


	ubuttons('sampledev2', {
		style: 'jadm',
		align: 'right',
		menu: {
			mq: {label: 'Quem somos', icon: 'alert bg-blink' },
			mt: {label: 'Treinamentos', icon: 'graduation-hat' },
			me: {label: 'Software', icon: 'json xbg-blink-slow' },
			ms: {label: 'Serviços', icon: 'magic xbg-blink-fast' },
			me: {label: 'Erro', icon: 'error xbg-blink' },
			mu: {label: 'Suporte', icon: 'headphone' },
			mc: {label: 'Contato', icon: 'folder-bookmark' },
			mm: {label: 'Meu cadastro', icon: 'clients' }
		},
		onclick: function(nid, btn_id, btn_obj){
			stdlib.debug("Click REMOTE nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
		}
	});


	ubuttons('sample01', {
		style: 'web',
		align: 'right',
		menu: {
			a: {label: 'Themes'},
			b: {label: 'Widgetkit'},
			c: {label: 'ZOO'},
			d: {label: 'Icons'},
			e: {label: 'Support'},
			f: {label: 'Company'},
			g: {label: 'Blog'}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-stack">
	<div class="demo-card demo-scroll" style="min-height: 80px; text-align: right;"><span id="sampledev1"></span></div>
	<div class="demo-card demo-scroll" style="min-height: 80px; text-align: right;"><span id="sampledev2"></span></div>
	<div class="demo-card demo-scroll" style="min-height: 80px; text-align: right;"><span id="sample01"></span></div>
</div>

<!-- //@html-end -->
