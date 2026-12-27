<?php
	// @title: Barras verticais
	// @description: 28 medidores vgauge, um por cor, atualizados a cada 1s via JSON.

	$MAX = 28;

	$colors = array(
		'#0B9', '#0CF', '#fff', '#aaa',
		'#faa', '#afa', '#aaf', '#f88',
		'#5f5', '#8f8', '#B94', '#aa6',

		'#1Ca', '#19b', '#777', '#bbb',
		
		'#F33', '#0F0', '#00A', '#f55',

		'#F00', '#0F0', '#00F', '#FF0',
		'#F0F', '#FF0', '#0FF', '#FA0'
	);
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	<?php
	for($i=0; $i<$MAX; $i++){
	?>
		jgauge('g<?php echo $i; ?>', {
			type: 'vgauge',
			width: 20,
			height: 140,
			color: {
				border: '<?php echo $colors[$i]; ?>',
				fill: '<?php echo $colors[$i]; ?>'
			},
			url: '/web/samples/jgauge/json-jgauge.php',
			data: {console: 'tst'},
			loadmethod: 'json',
			interval: 1
		});
	<?php
	}
	?>

//@script-end

	// Mudar background
	var b = document.getElementById('mainbody');
	b.style.backgroundImage = "url('/web/assets/ui/bg_apple_dark.gif')";

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="color: #cbd5e1;">
	<?php for($i=0;$i<$MAX;$i++){ ?>
		<div id="g<?php echo $i; ?>" style="margin: 4px; display: inline-block;"></div>
	<?php } ?>
</div>

<!-- //@html-end -->
