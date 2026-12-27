<?php
	// @title: Bolinhas no tamanho certo
	// @description: O tamanho das células depende da quantidade de itens e da largura da janela: poucos itens ficam grandes, muitos encolhem para caber. Os botões trocam a quantidade; o total fica guardado na janela com wide_store().
	// @stage: 600
	// Tela de origem: admin4-beeping, jrpc/hive_sensors.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// tamanho da celula e largura ocupada conforme a quantidade
	var _fit = function(_total, _width){
		var _size = 'big', _cell = 53;
		if(_total >= 350){ _size = 'mic'; _cell = 21; }
		else if(_total >= 150){ _size = 'min'; _cell = 29; }
		else if(_total >= 60){ _size = 'med'; _cell = 35; }
		return { style_size: _size, collimit: stdlib.max(4, stdlib.toint((_width - 60) / _cell)) };
	};
	// so redesenha quando o tamanho ou o numero de colunas mudou
	var _resize = function(_width){
		var _new = _fit(stdlib.toint(wide_store('balls', 'total')), _width);
		var _key = _new.style_size+_new.collimit;
		if(_key===wide_store('balls', 'key')) return;
		wide_store('balls', 'key', _key);
		jgrid_set('balls_grid', _new);
	};

	wide('balls', {
		title: 'Sensores', icon: 'hive-colors',
		width: 720, min_width: 300,
		height: 460, min_height: 260,
		html: stdlib.cut_html('balls_html'),
		onresize: function(_nid, _width){ _resize(_width); },
		onload: function(){
			var _data = function(_total){ return { console: 'hosts', limit: _total }; };

			ubuttons('balls_btns', {
				style: 'win7',
				menu: { 40: { label: '40 sensores', icon: 'eye' }, 120: { label: '120 sensores', icon: 'eye' }, 200: { label: '200 sensores', icon: 'eye' }, 500: { label: '500 sensores', icon: 'eye' } },
				onclick: function(_nid, _btn_id){ jgrid_refresh('balls_grid', { data: _data(_btn_id) }); }
			});
			jgrid('balls_grid', {
				style: 'ball', palette: 1,
				style_size: _fit(120, 720).style_size, collimit: _fit(120, 720).collimit,
				stdcell: { id: 0, status: 0 },
				loadmethod: 'json', url: '/web/samples/uimonitor/json-uimonitor.php', data: _data(120),
				interval: 3,
				onprefill: function(_nid, _total){
					stdlib.set_html('balls_count', 'Sensores: '+_total);
					if(_total===wide_store('balls', 'total')) return;
					wide_store('balls', 'total', _total);
					// fora do desenho atual: jgrid_set redesenha a grade
					setTimeout(function(){ _resize(wide_obj('balls').width); }, 10);
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="balls_html">
	<div id="balls_btns" style="position:absolute;top:0px;left:0px;right:0px;height:24px;"></div>
	<div class="jtable_frame" id="balls_count" style="top:28px;height:42px;bottom:auto;padding:0px 10px;font-size:28px;line-height:42px;"></div>
	<div class="jtable_frame" style="top:78px;padding:10px;"><div id="balls_grid" style="width:100%;"></div></div>
</div>

<!-- //@html-end -->
