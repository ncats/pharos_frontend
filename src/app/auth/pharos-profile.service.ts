import { EnvironmentInjector, Injectable, runInInjectionContext } from '@angular/core';
import {AngularFirestore} from '@angular/fire/compat/firestore';
import * as firebase from 'firebase/compat/app';
import {AngularFireAuth} from '@angular/fire/compat/auth';
import { BehaviorSubject, ReplaySubject } from 'rxjs';

/**
 * service to retrieve profile info from firebase, based on user id token
 */
@Injectable({
  providedIn: 'root'
})
export class PharosProfileService {


  /**
   * subject to track user profile
   */
  private _profileSource = new BehaviorSubject<any>(null);


  /**
   * Observable stream of visibility changes
   * @type {Observable<boolean>}
   */
  profile$ = this._profileSource.asObservable();

  /**
   * user object
   * todo once standardized, should be an object model
   */
  private user;
  private providerPhotoURL: string | null = null;

  get currentPhotoURL(): string | null {
    return this.providerPhotoURL || this.user?.providerData?.find(provider => provider.photoURL)?.photoURL || this.user?.photoURL || null;
  }

  useProviderPhotoURL(url: string) {
    if (!url?.startsWith('https://')) {
      return;
    }
    this.providerPhotoURL = url;
    const profile = this._profileSource.getValue();
    if (profile) {
      this._profileSource.next(profile);
    }
  }


  isLoggedIn: ReplaySubject<boolean> = new ReplaySubject<boolean>(null);

  /**
   * get and filter user collection on init
   * @param userCollection
   * @param afAuth
   */
  constructor(
    private userCollection: AngularFirestore,
    public afAuth: AngularFireAuth,
    private injector: EnvironmentInjector

  ) {
    this.afAuth.onAuthStateChanged(user => {
      if (this.user?.uid !== user?.uid) {
        this.providerPhotoURL = null;
      }
      this.user = user;
      if (user) {
        this.isLoggedIn.next(true);
        this.fetchUserProfile(user);
      } else {
        //  firebase.default.auth().updateCurrentUser(null);
        this.isLoggedIn.next(false);
        this._profileSource.next(null);
      }
    });
  }

  private userDoc(uid: string) {
    return runInInjectionContext(this.injector, () => this.userCollection.collection('users').doc(uid));
  }

  /**
   * fetch and broadcast user profile. if it doesn't exist, create one from the user collection login
   * @param user
   */
  fetchUserProfile(user) {
    this.userDoc(user.uid)
      .get()
      .subscribe(profile => {
        if (profile.exists) {
          this.isLoggedIn.next(true);
          this._profileSource.next(profile);
        } else {
          this.userDoc(user.uid)
            .set({
              name: user.displayName,
              profilePic: user.photoURL
            }).then(() => {
              this.fetchUserProfile(user);
            }
          );
        }
      });
  }

  /**
   * broadcast profile object
   * @param profile
   */
  setProfile(profile) {
    this._profileSource.next(profile);
  }

  /**
   * update profile with saved target collections
   * @param id
   */
  updateSavedCollection(id: string) {
    const profile = this._profileSource.getValue().data();
    if (profile.collection) {
    profile.collection.push(id);
    } else {
    profile.collection = [id];
    }
    this.userDoc(this.user.uid)
      .update(profile).then(res => {
      this.fetchUserProfile(this.user);
    });
  }

  updateEntireCollection(ids: string[]) {
    const profile = this._profileSource.getValue().data();
    profile.collection = ids;
    this.userDoc(this.user.uid)
      .update(profile).then(res => {
      this.fetchUserProfile(this.user);
    });
  }

  /**
   * logout and remove user profile
   */
  logout() {
    firebase.default.auth().signOut();
    this.isLoggedIn.next(false);
    this._profileSource.next(null);
  }

/*  isLoggedIn() {
    return this.afAuth.authState.pipe(
      map(
        (response: any) => {
          console.log(response);
          this.isLoggedIn.next(response);
          return response;
        }
      ));
  }*/
}



