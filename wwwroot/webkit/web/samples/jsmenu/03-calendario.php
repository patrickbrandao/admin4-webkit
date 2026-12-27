<?php
	// @title: Calendário
	// @description: Menu do módulo calendar preenchendo um campo de data; o segundo define feriados, datas mínima/máxima e dias permitidos.
	// @debug: 0
	// @stage: 320
?>
<script language="javascript">

	var menu1, calendario1;

	function widget_boot(){

//@script-start

	calendario1 = function(){
		jsmenu('x1', {
			setid: "evento",
			position: 'evento',
			module: 'calendar',
			align: 'right',
			valign: 'bottom'
		});
	}

	menu1 = function(){

		jsmenu('x1', {
			xonclick: function(_nid, _menu_id, _menu_obj){
				stdlib.debug("General onclick nid="+_nid+" menu_id="+_menu_id+" obj="+stdlib.debugobj(_menu_obj), true);
				return(true);
			},
			holidays: {
				'natal': {month: 12, day: 25},
				'nada': {month: 6, day: 8},
				'algo': {month: 6, day: 1}
			},
			permits: {
				past: true,
				today: true,
				future: true,
				sunday: false,
				holiday: true
			},
			min_date: '2011-05-10',
			max_date: '2011-07-27',
			setid: "mnv",
			position: 'xmme2',
			module: 'calendar',
			align: 'right',
			valign: 'bottom'
		});

	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-fit demo-form">
	<label for="evento">Data do evento</label>
	<div id="xmme1"><input type="text" id="evento" name="evento" value="20/01/2012" onclick="calendario1();"></div>
	<label for="mnv">Com feriados e limites</label>
	<div id="xmme2"><input type="text" id="mnv" name="mnv" value="25/10/2011" onclick="menu1();"></div>
</div>

<!-- //@html-end -->
