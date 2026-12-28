// Registro no barramento de componentes

	cm_register_object_callback('jheatmap', jheatmap_component_get);
	cm_register_reply_callback('jheatmap', jheatmap_reply);
	cm_register_clean_callback('jheatmap', jheatmap_clean);
	cm_register_cleanup_callback('jheatmap', jheatmap_cleanup);
