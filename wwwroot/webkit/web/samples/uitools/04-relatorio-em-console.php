<?php
	// @title: Relatório em texto colorido
	// @description: Saída técnica montada no servidor dentro de um único pre, com cores por função: título em branco, texto em ciano, nome de variável em verde escuro e valor em verde. A janela só fornece moldura e rolagem.
	// @stage: 560
	// Telas de origem: admin4-system, jrpc/pcibus_open.php; admin4-routing, jrpc/ospfv2full.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('console', {
		title: 'Dispositivo 03:00.0 - Controladora de rede', icon: 'nic',
		style: 'sblack',
		bstyle: 'background-color:#101316;',
		width: 760, height: 420,
		html: stdlib.cut_html('console_html')
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="console_html">
<pre style="background:transparent;border:none;margin:0px;padding:10px;color:#0ff;font:12px/17px Menlo, Consolas, monospace;">
<?php
	$sections = array(
		'Dispositivo' => "03:00.0 Controladora de rede: Adaptador Gigabit de demonstração (rev 01)\n        Subsistema: Empresa Exemplo Adaptador de 2 portas\n        Estado: Controle+ Memória+ Mestre+ Paridade-\n        Interrupção: pino A ligado à IRQ 40\n        Nó de memória: 0",
		'Recursos' => "        Região 0: memória em df200000 (64 bits) [tamanho=128K]\n        Região 2: memória em df280000 (64 bits) [tamanho=16K]\n        Capacidades: [40] energia, [50] mensagens, [70] filas",
		'Conteúdo bruto' => "00: 5e 00 53 10 06 04 10 00 01 00 00 02 10 00 80 00\n10: 04 00 20 df 00 00 00 00 04 00 28 df 00 00 00 00\n20: 00 00 00 00 00 00 00 00 00 00 00 00 5e 00 01 00"
	);
	$vars = array('Driver' => 'demo-net', 'Velocidade do barramento' => '5.0 GT/s', 'Largura do barramento' => 'x4', 'Interface' => 'eth0');
	foreach($sections as $title=>$text)
		echo '<i style="color:#fff;">',$title,':</i>',"\n",htmlspecialchars($text),"\n\n";
	echo '<i style="color:#fff;">Definições em uso:</i>',"\n";
	foreach($vars as $name=>$value)
		echo '<i style="color:#0aa;">',str_pad($name.':', 28),'</i><i style="color:#0f0;">',htmlspecialchars($value),'</i>',"\n";
?>
</pre>
</div>

<!-- //@html-end -->
