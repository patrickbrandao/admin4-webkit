<?php
	// @title: Acontecimentos em tempo real
	// @description: Quando o sistema avisa cada ocorrência (WebSocket, eventos), use jheatmap_hit(): o componente soma, acende a célula e apaga aos poucos conforme o decay. Clique nas células para gerar as suas.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('hits', {
		count: 300,
		value_scale: 4,
		decay: 0.85,
		title: 'Ocorrências',
		oncellclick: function(_nid, _index){
			jheatmap_hit('hits', _index, 5);
		}
	});

	// ocorrencias simuladas, concentradas em poucas celulas
	var _hot = [31, 32, 77, 140, 141, 170, 222, 268];
	var _total = 0;
	var _timer = window.setInterval(function(){
		if(!jheatmap_obj('hits')){ window.clearInterval(_timer); return; }
		for(var _i=0; _i<4; _i++)
			jheatmap_hit('hits', Math.random() < 0.6 ? _hot[Math.floor(Math.random() * _hot.length)] : Math.floor(Math.random() * 300));
		_total += 4;
		stdlib.set_html('hits_log', _total);
	}, 250);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="hits"></div>
<p class="demo-output">Ocorrências registradas: <span id="hits_log">0</span></p>

<!-- //@html-end -->
