import {inject, Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Member, MemberRequest} from "../models/member.model";
import {Observable} from "rxjs";


@Injectable({
  providedIn: 'root'
})
export class MemberService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/members';



  createMember(member: MemberRequest): Observable<Member> {
    return this.http.post<Member>(this.apiUrl, member);
  }



  getAllMembers(): Observable<Member[]> {
    return this.http.get<Member[]>(this.apiUrl);
  }



  getMemberById(id: number): Observable<Member> {
    return this.http.get<Member>(`${this.apiUrl}/${id}`);
  }


  updateMember(id: number, member: MemberRequest): Observable<Member> {
    return this.http.put<Member>(`${this.apiUrl}/${id}`, member);
  }

  deleteMember(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  searchMembers(name: string): Observable<Member[]> {
    return this.http.get<Member[]>(`${this.apiUrl}/search?name=${encodeURIComponent(name)}`);
  }


}
