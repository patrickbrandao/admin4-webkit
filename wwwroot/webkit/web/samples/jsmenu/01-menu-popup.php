<?php
	// @title: Menu de escolha
	// @description: Menus suspensos ancorados a um elemento, com alinhamento horizontal/vertical diferente em cada um e separador antes do último item.
	// @stage: 280
?>
<script language="javascript">

	var menu2;

	function widget_boot(){

//@script-start

	popup_menu1 = function(){
		jsmenu('popup_menu1', {
			style: 'win7',
			type: 'choice',
			menu: {
				a: {label: 'Primeira', icon: 'robot'},
				b: {label: 'Segunda', icon: 'alert'},
				c: {label: 'Terceira', icon: 'backup'},
				d: {label: 'Quarta', icon: 'drink'},
				e: {label: 'Delete', icon: 'edit', separator: 'before'}
			},
			position: 'popmenu1',
			align: 'right',
			valign: 'bottom'
		});
	}


	popup_menu2 = function(){
		jsmenu('popup_menu2', {
			style: 'win7',
			type: 'choice',
			menu: {
				a: {label: 'Primeira', icon: 'robot'},
				d: {label: 'Quarta', icon: 'drink'},
				e: {label: 'Delete', icon: 'edit', separator: 'before'}
			},
			position: 'popmenu2',
			align: 'left',
			valign: 'bottom'
		});
	}


	popup_menu3 = function(){
		jsmenu('popup_menu3', {
			style: 'win7',
			type: 'choice',
			menu: {
				a: {label: 'Primeira', icon: 'robot'},
				d: {label: 'Quarta', icon: 'drink'},
				e: {label: 'Delete', icon: 'edit', separator: 'before'}
			},
			position: 'popmenu3',
			align: 'left',
			valign: 'top'
		});
	}

	menu2 = function(){
		jsmenu('m1', {
			style: 'win7',
			menu: {
				a: {label: 'Primeira', icon: 'robot'},
				b: {label: 'Segunda', icon: 'alert'},
				c: {label: 'Terceira', icon: 'backup'},
				d: {label: 'Quarta', icon: 'drink'},
				e: {label: 'Delete', icon: 'edit', separator: 'before'}
			},
			position: 'xmme2',
			align: 'right',
			valign: 'bottom'

		});
	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-row" style="padding-top: 160px; gap: 24px;">
	<button type="button" class="demo-button" id="popmenu1" onclick="popup_menu1();">À direita</button>
	<button type="button" class="demo-button" id="popmenu2" onclick="popup_menu2();">À esquerda</button>
	<button type="button" class="demo-button" id="popmenu3" onclick="popup_menu3();">À esquerda, acima</button>
	<button type="button" class="demo-button" id="xmme2" onclick="menu2();">À direita, sem tipo definido</button>
</div>

<!-- //@html-end -->
