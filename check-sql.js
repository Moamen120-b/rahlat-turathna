const m = window.monaco.editor.getModels()[0];
m.setValue("select coalesce(string_agg(name, ', ' order by name), '(none)') as files from storage.objects where bucket_id = 'photos';\n");
return m.getValue().length;
