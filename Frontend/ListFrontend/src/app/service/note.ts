import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Notes } from '../models/notesm';

@Injectable({
  providedIn: 'root'
})
export class Note {
  private apiUrl = 'http://127.0.0.1:8000/api/notes/';
  constructor(private http:HttpClient){}

  getNotes(): Observable<Notes[]> {
    return this.http.get<Notes[]>(this.apiUrl);
  }

  createNote(note:Notes): Observable<Notes>{
    return this.http.post<Notes>(this.apiUrl, note);
  }

  updateNote(note: Notes): Observable<Notes>{
    return this.http.put<Notes>(`${this.apiUrl}${note.id}/`, note);
  }

  deleteNote(id:Number): Observable<Notes>{
    return this.http.delete<Notes>(`${this.apiUrl}${id}/`)
  }
}
