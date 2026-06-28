import { useState } from "react";
import {
  FolderIcon, FileIcon, FileTextIcon, FileImageIcon, UploadCloudIcon,
  MoreHorizontalIcon, SearchIcon, GridIcon, ListIcon, FolderPlusIcon,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

type FileItem = { id: number; name: string; type: "folder"|"pdf"|"image"|"doc"; size: string; modified: string; owner: string };

const files: FileItem[] = [
  { id: 1, name: "Design Assets",      type: "folder", size: "—",      modified: "Jun 25, 2026", owner: "Alice" },
  { id: 2, name: "Reports",            type: "folder", size: "—",      modified: "Jun 24, 2026", owner: "Bob" },
  { id: 3, name: "June Report.pdf",    type: "pdf",    size: "2.4 MB", modified: "Jun 25, 2026", owner: "Frank" },
  { id: 4, name: "Logo Final.png",     type: "image",  size: "840 KB", modified: "Jun 23, 2026", owner: "Carol" },
  { id: 5, name: "Design System.pdf",  type: "pdf",    size: "5.1 MB", modified: "Jun 22, 2026", owner: "Alice" },
  { id: 6, name: "Meeting Notes.docx", type: "doc",    size: "120 KB", modified: "Jun 21, 2026", owner: "Bob" },
  { id: 7, name: "Banner v3.png",      type: "image",  size: "1.2 MB", modified: "Jun 20, 2026", owner: "Carol" },
  { id: 8, name: "API Docs.pdf",       type: "pdf",    size: "3.8 MB", modified: "Jun 19, 2026", owner: "David" },
];

function FileTypeIcon({ type }: { type: FileItem["type"] }) {
  const cls = "size-5";
  if (type === "folder") return <FolderIcon className={`${cls} text-primary`} />;
  if (type === "pdf")    return <FileTextIcon className={`${cls} text-destructive`} />;
  if (type === "image")  return <FileImageIcon className={`${cls} text-blue-500`} />;
  return <FileIcon className={`${cls} text-muted-foreground`} />;
}

function UploadArea() {
  const [dragging, setDragging] = useState(false);
  const [uploads, setUploads] = useState([
    { name: "logo-v2.png",       progress: 100, status: "done" },
    { name: "design-tokens.pdf", progress: 72,  status: "uploading" },
    { name: "banner.jpg",        progress: 0,   status: "error" },
  ]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button><UploadCloudIcon />Upload files</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Upload files</DialogTitle><DialogDescription>Drag & drop files or click to browse.</DialogDescription></DialogHeader>
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); }}
          className={`flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed py-10 transition-colors ${dragging ? "border-primary bg-primary/5" : "border-border"}`}
        >
          <UploadCloudIcon className={`size-10 ${dragging ? "text-primary" : "text-muted-foreground"}`} />
          <div className="text-center">
            <p className="text-sm font-medium">Drop files here or <button className="text-primary hover:underline">browse</button></p>
            <p className="text-muted-foreground text-xs mt-1">PNG, JPG, PDF, DOCX up to 50MB</p>
          </div>
        </div>
        {uploads.length > 0 && (
          <div className="flex flex-col gap-2 mt-2">
            {uploads.map((u, i) => (
              <div key={i} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="truncate">{u.name}</span>
                  <Badge variant={u.status === "done" ? "default" : u.status === "error" ? "destructive" : "outline"} className="text-xs ml-2 shrink-0">
                    {u.status === "done" ? "Done" : u.status === "error" ? "Failed" : `${u.progress}%`}
                  </Badge>
                </div>
                <div className="bg-muted h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${u.status === "error" ? "bg-destructive" : "bg-primary"}`}
                    style={{ width: `${u.status === "error" ? 30 : u.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Close</Button></DialogClose>
          <Button>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function FileManagerDemo() {
  const [view, setView] = useState<"grid"|"list">("list");
  const [search, setSearch] = useState("");
  const filtered = files.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex flex-col gap-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <button className="text-primary hover:underline">My Drive</button>
        <span>/</span>
        <span>Projects</span>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="relative">
            <SearchIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input placeholder="Search files…" className="pl-9 w-64" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="flex rounded-md border overflow-hidden">
            <Button variant={view === "grid" ? "default" : "ghost"} size="icon" className="rounded-none size-9" onClick={() => setView("grid")}><GridIcon /></Button>
            <Button variant={view === "list" ? "default" : "ghost"} size="icon" className="rounded-none size-9" onClick={() => setView("list")}><ListIcon /></Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><FolderPlusIcon />New folder</Button>
          <UploadArea />
        </div>
      </div>

      {view === "list" ? (
        <div className="rounded-lg border">
          <Table>
            <TableHeader><TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Modified</TableHead>
              <TableHead>Size</TableHead>
              <TableHead className="w-10" />
            </TableRow></TableHeader>
            <TableBody>
              {filtered.map(f => (
                <TableRow key={f.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileTypeIcon type={f.type} />
                      <span className="text-sm">{f.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{f.owner}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{f.modified}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{f.size}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Open</DropdownMenuItem>
                        <DropdownMenuItem>Download</DropdownMenuItem>
                        <DropdownMenuItem>Share</DropdownMenuItem>
                        <DropdownMenuItem>Rename</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map(f => (
            <Card key={f.id} className="cursor-pointer hover:bg-muted/40 transition-colors">
              <CardContent className="flex flex-col items-center gap-2 py-5 text-center">
                {f.type === "folder"
                  ? <FolderIcon className="size-12 text-primary" />
                  : f.type === "image"
                  ? <FileImageIcon className="size-12 text-blue-500" />
                  : f.type === "pdf"
                  ? <FileTextIcon className="size-12 text-destructive" />
                  : <FileIcon className="size-12 text-muted-foreground" />
                }
                <p className="text-xs font-medium leading-tight line-clamp-2">{f.name}</p>
                <p className="text-muted-foreground text-xs">{f.size}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{filtered.length} items</span>
        <span>12.4 GB used of 50 GB</span>
      </div>
    </div>
  );
}
