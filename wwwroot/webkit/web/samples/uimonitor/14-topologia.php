<?php
	// @title: Topologia desenhada em SVG
	// @description: Interfaces de rede, processadores com seus núcleos e nós de memória posicionados por cálculo. As curvas de svglib.draw_vline2() ligam cada interface aos núcleos que a atendem: quanto mais grossa, maior o fluxo.
	// @stage: 660
	// Tela de origem: admin4-system, jrpc/hwtopo.php e js/code_system.js
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _w = 900, _h = 480;			// area de desenho
	var _irqs = 6, _threads = 16;
	var _pos = { irq: {}, thread: {} };

	// caixa posicionada em pixels
	var _box = function(_class, _id, _x, _y, _bw, _bh, _html){
		return '<div class="topo-'+_class+'" id="'+_id+'" style="left:'+_x+'px;top:'+_y+'px;width:'+_bw+'px;height:'+_bh+'px;">'+(_html ? _html : '')+'</div>';
	};

	// desenho fixo: so as medidas mudam depois
	var _build = function(){
		var _html = '';
		var _iw = _w / _irqs;
		for(var _i=0; _i<_irqs; _i++){
			_html += _box('irq', 'topo_irq_'+_i, _i * _iw + 20, 14, _iw - 40, 34, 'eth'+_i);
			_pos.irq[_i] = { x: _i * _iw + _iw / 2, y: 48 };
		}
		for(var _s=0; _s<2; _s++){
			var _sx = _s * (_w / 2) + 10;
			var _sw = _w / 2 - 20;
			_html += _box('socket', 'topo_socket_'+_s, _sx, 200, _sw, 140, '<span>Processador '+_s+'</span>');
			_html += _box('node', 'topo_node_'+_s, _sx, 390, _sw, 76, '<div class="topo-fill"></div><b></b>');
			var _tw = (_sw - 20) / (_threads / 2);
			for(var _t=0; _t<_threads / 2; _t++){
				var _id = _s * (_threads / 2) + _t;
				var _x = _sx + 10 + _t * _tw + 3;
				_html += _box('thread', 'topo_thread_'+_id, _x, 212, _tw - 6, 96, '<div class="topo-system"></div><div class="topo-user"></div>');
				_pos.thread[_id] = { x: _x + (_tw - 6) / 2, y: 212 };
			}
			// ligacao do processador com a memoria
			_html += _box('bus', 'topo_bus_'+_s, _sx + _sw / 2 - 5, 341, 10, 49);
		}
		stdlib.set_html('topo_view', '<svg id="topo_links" width="'+_w+'" height="'+_h+'"></svg>'+_html);
	};

	// aplicar as medidas recebidas
	var _sync = function(_json){
		for(var _t in _json.threads){
			var _parts = stdlib.getdom('topo_thread_'+_t).children;
			_parts[0].style.height = _json.threads[_t].system+'%';
			_parts[1].style.height = _json.threads[_t].user+'%';
		}
		for(var _n in _json.nodes){
			var _node = stdlib.getdom('topo_node_'+_n).children;
			_node[0].style.width = _json.nodes[_n]+'%';
			_node[1].innerHTML = 'Memória '+_n+': '+_json.nodes[_n]+'%';
		}
		var _svg = '';
		for(var _i in _json.irqs)
			for(var _c in _json.irqs[_i]){
				var _flow = _json.irqs[_i][_c];
				if(!_flow) continue;
				var _a = _pos.irq[_i], _b = _pos.thread[_c];
				_svg += '<g style="stroke-width:'+(0.5 + _flow / 2)+'px;">'+svglib.draw_vline2('topo_link_'+_i+'_'+_c, 'topo-link', _a.x, _a.y, _b.x, _b.y)+'</g>';
			}
		stdlib.set_html('topo_links', _svg);
	};

	wide('topo', {
		title: 'Topologia: 2 processadores, 16 núcleos, 2 nós de memória', icon: 'master-red-nodesblue',
		width: 940, height: 540,
		resizable: false, scroll: false,
		html: stdlib.cut_html('topo_html'),
		onload: function(){
			jstab('topo_tab', {
				style: 'win7',
				tabs: {
					view: {
						label: 'Topologia', icon: 'master-red-nodesblue', scroll: false,
						html: '<div id="topo_view"></div>',
						onload: function(){
							_build();
							uajax('topo_engine', {
								anchor: 'topo_view', datatype: 'json',
								url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'topology' },
								interval: 1,
								onreply: function(_nid, _json){ _sync(_json); }
							});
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

<style>
	#topo_view { position: relative; width: 900px; height: 480px; margin: 0px auto; font-size: 10px; }
	#topo_view > div { position: absolute; box-sizing: border-box; border-radius: 5px; }
	#topo_links { position: absolute; left: 0px; top: 0px; }
	.topo-link { fill: none; stroke: #f58a1f; stroke-dasharray: 10 1; }
	.topo-irq { border: 1px solid #389; background-color: #dff3f7; text-align: center; line-height: 32px; }
	.topo-socket { border: 1px solid #888; background-color: #f3f3f3; }
	.topo-socket span { position: absolute; bottom: 6px; left: 12px; }
	.topo-thread { border: 1px solid #6a6; background-color: #e6f8e6; overflow: hidden; }
	.topo-thread div { position: absolute; left: 0px; right: 0px; bottom: 0px; transition: height .8s; }
	.topo-thread .topo-user { background-color: rgba(220, 40, 40, .45); }
	.topo-thread .topo-system { background-color: #f93; }
	.topo-node { border: 1px solid #47a; background-color: #eaf1fb; overflow: hidden; }
	.topo-node b { position: absolute; left: 12px; top: 30px; }
	.topo-fill { height: 100%; background-color: #9cc0ee; transition: width .8s; }
	#topo_view > .topo-bus { border-radius: 0px; background-color: #5ac8ff; }
</style>
<div id="topo_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="topo_tab"></div></div>
</div>

<!-- //@html-end -->
