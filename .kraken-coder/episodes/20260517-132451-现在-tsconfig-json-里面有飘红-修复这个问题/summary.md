# 现在 tsconfig.json 里面有飘红 修复这个问题

## User Goal

现在 tsconfig.json 里面有飘红 修复这个问题

## Result Summary

已修复。添加了 `"ignoreDeprecations": "6.0"` 来消除 `moduleResolution=node10` 的弃用警告。

如果你希望彻底迁移到新的模块解析方式（推荐长期方案），可以将 `moduleResolution` 改为 `"bundler"` 或 `"node16"`，但这可能需要调整项目中的导入方式。当前方案是最小改动，直接消除飘红。
