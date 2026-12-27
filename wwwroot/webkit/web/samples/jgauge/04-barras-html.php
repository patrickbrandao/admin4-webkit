<?php
	// @title: Barras em HTML/CSS
	// @description: Protótipos estáticos de barras (memória, percentuais, medida atual x anterior) feitos só com DIVs, sem JavaScript.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Sem JavaScript: as barras abaixo sao apenas HTML/CSS (valores aleatorios gerados no PHP).

//@script-end

	// Mudar background
	var b = document.getElementById('mainbody');
	b.style.backgroundImage = "url('/web/assets/ui/bg_apple_dark.gif')";

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="color: #cbd5e1;">
<div style="" id="t1">
	<br />
	<table border="0" width="100%">
		<tr>
			<td>
				<div style="position: relative; display: block; width: 17px; height: 105px; border: 1px solid #999;">
					<!-- usada -->
					<div style="position: absolute; height: 20px; bottom: 1px; left: 1px; right: 1px; background-color: #A00;"></div>
					<!-- buffer -->
					<div style="position: absolute; height: 10px; bottom: 22px; left: 1px; right: 1px; background-color: #040;"></div>
					<!-- cached -->
					<div style="position: absolute; height: 10px; bottom: 33px; left: 1px; right: 1px; background-color: #060;"></div>
					<!-- free -->
					<div style="position: absolute; height: 60px; bottom: 44px; left: 1px; right: 1px; background-color: #0A0;"></div>
				</div>
			</td>
		</tr>
	</table>

	<br />


	<table border="0" width="500">
		<tr>
			<td>
			<!-- ? 1 -->
			
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #0B9;">
				<div style="position: absolute; height: 20%; bottom: 1px; left: 1px; right: 1px; background-color: #0B9;">
				</div>
			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #0B9; font-size: 9px; font-family:Verdana, Geneva, sans-serif;
			">40%</div>
			
			<!-- ! 1 -->
			</td>


			<td>
			<!-- ? 2 -->
			
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #90B;">
				<div style="position: absolute; height: 40%; bottom: 1px; left: 1px; right: 1px; background-color: #90B;">
				</div>
			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #90B; font-size: 9px; font-family:Verdana, Geneva, sans-serif;
			">40%</div>
				
			<!-- ! 2 -->
			</td>

			<td>
			<!-- ? 3 -->
			
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #B90;">
				<div style="position: absolute; height: 40%; bottom: 1px; left: 1px; right: 1px; background-color: #B90;">
				</div>
			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #B90; font-size: 9px; font-family:Verdana, Geneva, sans-serif;
			">40%</div>
			
			<!-- ! 3 -->
			</td>

			<td>
			<!-- ? 4 -->
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #0CF;">
				<div style="position: absolute; height: 40%; bottom: 1px; left: 1px; right: 1px; background-color: #0CF;">
				</div>
			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #0CF; font-size: 9px; font-family:Verdana, Geneva, sans-serif;
			">40%</div>

			<!-- ! 4 -->
			</td>

			<td>
			<!-- ? 5 -->
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #F33;">
				<div style="position: absolute; height: 40%; bottom: 1px; left: 1px; right: 1px; background-color: #F33;">
				</div>
			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #F33; font-size: 9px; font-family:Verdana, Geneva, sans-serif;
			">40%</div>

			<!-- ! 5 -->
			</td>

			<td>
			<!-- ? 6 -->
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #fff;">
				<div style="position: absolute; height: 40%; bottom: 1px; left: 1px; right: 1px; background-color: #fff;">
				</div>
			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #fff; font-size: 9px; font-family:Verdana, Geneva, sans-serif;
			">40%</div>

			<!-- ! 6 -->
			</td>

			<td>
			<!-- ? 7 -->
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #FF6;">
				<div style="position: absolute; height: 40%; bottom: 1px; left: 1px; right: 1px; background-color: #FF6;">
				</div>
			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #FF6; font-size: 9px; font-family:Verdana, Geneva, sans-serif;
			">40%</div>

			<!-- ! 7 -->
			</td>

			<td>
			<!-- ? 8 -->
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #0F0;">
				<div style="position: absolute; height: 40%; bottom: 1px; left: 1px; right: 1px; background-color: #0F0;">
				</div>
			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #0F0; font-size: 9px; font-family:Verdana, Geneva, sans-serif;
			">40%</div>

			<!-- ! 8 -->
			</td>

			<td>
			<!-- ? 4a -->
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #0CF;">


				<!-- medida atual -->
				<div style="position: absolute; height: 40%; bottom: 1px; left: 6px; right: 1px; background-color: #0CF;
				opacity: 0.5;
				"></div>

				<!-- medida anterior -->
				<div style="position: absolute; height: 70%; bottom: 1px; left: 1px; width: 4px; background-color: #0CF;
				opacity: 0.8;"></div>


			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #0CF;
			font-size: 9px;
			font-family:Verdana, Geneva, sans-serif;
			z-index: 2;
			">40%</div>

			<!-- ! 4a -->
			</td>
		
			<td>
			<!-- ? 5a -->
			<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #F33;">

				<!-- medida atual -->
				<div style="position: absolute; height: 99%; bottom: 1px; left: 6px; right: 1px; background-color: #F33;
				opacity: 0.5;z-index: 1;
				"></div>

				<!-- medida anterior -->
				<div style="position: absolute; height: 99%; bottom: 1px; left: 1px; width: 4px; background-color: #F33;
				opacity: 0.8;z-index: 1;"></div>


			</div>
			<!-- label -->
			<div style="height: 50%; top: 0px; left: 0px; color: #F33;
			font-size: 9px;
			font-family:Verdana, Geneva, sans-serif;
			">100%</div>


			<!-- ! 5a -->
			</td>
		</tr>
	</table>
	<br />

	<table border=0 width="280">
		<tr>
		<?php
		for($i=0;$i<8;$i++){
			$n = rand(1,99);
			$a = rand(1,99);
			
			// FF6 - amarelo
			// 0CF - azul claro
			// 0B9 - verde/azul
			// F33 - vermelho
			
			// padrao: verde claro
			$color = '0B9';
		
		
			if($n>=50) $color = '0CF';
			if($n>=70) $color = 'FF6';
			if($n>=80) $color = 'F33';
			
		?>
		<td>
		<!-- ? 4a -->
		<div style="position: relative; display: block; width: 17px; height: 140px; border: 1px solid #<?php echo $color; ?>;">
			<!-- medida atual -->
			<div style="position: absolute; height: <?php echo $n; ?>%; bottom: 1px; left: 6px; right: 1px; background-color: #<?php echo $color; ?>;
			opacity: 0.5;
			"></div>

			<!-- medida anterior -->
			<div style="position: absolute; height: <?php echo $a; ?>%; bottom: 1px; left: 1px; width: 4px; background-color: #<?php echo $color; ?>;
			opacity: 0.8;"></div>
		</div>
		<!-- label -->
		<div style="height: 10px; top: 0px; left: 0px; color: #<?php echo $color; ?>;font-size: 9px;font-family:Verdana, Geneva, sans-serif;"><?php echo $n; ?>%</div>
		<!-- ! 4a -->
		</td>
	<?php } ?>
		</tr>
	</table>

</div>
</div>

<!-- //@html-end -->
