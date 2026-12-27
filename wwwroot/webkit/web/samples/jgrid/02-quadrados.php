<?php
	// @title: Estilo quadrados (square)
	// @description: Grades no estilo square, uma para cada paleta de cores (0 a 8), carregadas via JSON.
	// @debug: 0

	$sizes = array('pico', 'nano', 'mic', 'min', 'med', 'big');
	$size = isset($_REQUEST['size']) ? $_REQUEST['size'] : 1;
	if(!in_array($size, $sizes)) $size = 'min';

	$max_pallets = 8;
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// square - quadrados
	<?php
		$id = 0;
		for($palette=0; $palette <= $max_pallets; $palette++){
	?>

	x<?php echo $id; ?> = jgrid('ygrid<?php echo $id; ?>', {
			style: 'square',
			style_size: '<?php echo $size; ?>',
			palette: <?php echo $palette; ?>,
			collimit: 22,
			onprefill: function(_nid, _total){
				stdlib.logit("Iniciando, contagem="+_total);
			},
			oncellclick: function(_nid){
				stdlib.logit("Clicou na celula");
			},

			onmouseover: function(_nid){
				stdlib.logit("Mouse sobre a celula");
			},
			onmouseout: function(_nid){
				stdlib.logit("Mouse retirado sobre a celula");
			},

			// declarar registro padrao (tipo e valor padrao das celulas)
			stdcell: {
				id: 0,
				status: 0,
				size: 0,
				count: 0,
				latency: 0
			},
			url: '/web/samples/jgrid/json-jgrid.php',
			x_interval: 1,
			data: { console: 'serie', limit: 66, max: 22 },
		});
	<?php
			$id++;
		}
	?>

//@script-end

		// Mudar background
		var b = document.getElementById('mainbody');
		b.style.backgroundColor = '#d5d9e0';
	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<table>
	<!-- square - quadrados -->
	<?php
		$id = 0;
		for($palette=0; $palette <= $max_pallets; $palette++){
	?>
	<tr>
		<td>
			<div class="squarebox">
				<div id="ygrid<?php echo $id; ?>"></div>
			</div>
		</td>
	</tr>
	<tr><td height="80"></td></tr>
	<?php
			$id++;
		}
	?>

	<tr><td height="40"></td></tr>

</table>

<!-- legenda de cores -->
<table width="100%" style="max-width: 1200px; font-size: 12px;">
	<tr>
		<td height="50"></td>
		<td bgcolor="#8c00ff">10: #8c00ff</td>
		<td bgcolor="#2020ff">25: #2020ff</td>
		<td bgcolor="#00c0ff">40: #00c0ff</td>
		<td bgcolor="#00f000">55: #00f000</td>
		<td bgcolor="#f0f000">70: #f0f000</td>
		<td bgcolor="#ffc000">85: #ffc000</td>
		<td bgcolor="#ff0000">100: #ff0000</td>
	</tr>
</table>

<!-- //@html-end -->
