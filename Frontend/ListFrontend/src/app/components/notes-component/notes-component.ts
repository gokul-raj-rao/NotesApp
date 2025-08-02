import { Component, OnInit } from '@angular/core';
import { Notes } from '../../models/notesm';
import { Note } from '../../service/note';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notes-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './notes-component.html',
  styleUrl: './notes-component.css'
})
export class NotesComponent implements OnInit{
  notes:Notes[]=[];
  newNote:Notes={title:'', content:''};
  

  constructor(private noteService:Note){}

  ngOnInit(): void {
    this.loadNotes();    
  }
  loadNotes(){
    this.noteService.getNotes().subscribe(data=>this.notes=data);
  }
  saveNote(){
    if (this.newNote.id){
      this.noteService.updateNote(this.newNote).subscribe(()=>{
        this.resetNote();
        this.loadNotes();
      });
    }else{
      this.noteService.createNote(this.newNote).subscribe(()=>{
        this.resetNote();
        this.loadNotes();
      });
    }
  }
  editNote(note:Notes){
    this.newNote={...note};
    console.log("Updated");
  }
  deleteNote(id:number){
    this.noteService.deleteNote(id).subscribe(()=> this.loadNotes());
    console.log("Deleted");
  }
  resetNote() {
    this.newNote = { title: '', content: '' };
  }
}
