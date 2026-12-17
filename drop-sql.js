const m = window.monaco.editor.getModels()[0];
m.setValue("drop policy if exists \"photos read by anyone\" on storage.objects;\ncreate policy \"photos read by anyone\" on storage.objects\n  for select to anon, authenticated\n  using (bucket_id = 'photos');\n");
return m.getValue().length;
